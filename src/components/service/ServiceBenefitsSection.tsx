import {
  ServiceRightArrowIcon,
  ServiceFreeIcon,
  ServiceCompletedIcon,
  LocationPinIcon,
} from "@/assets/icons/CommonIcons";
import BenefitCard from "./BenefitCard";
import BaseAccordion from "../base/BaseAccordion";
import { get } from "@/lib/api/ServerApiService";
import { GET_MUNICIPALITIES_BY_DIRECTION } from "@/lib/api/ApiRoutes";
import { getTranslationSync } from "@/i18n/i18n";
import Link from "next/link";
import { slugifySpaces } from "@/components/constants/Common";
import { routePath } from "@/components/constants/RoutePath";

type MunicipalitiesByDirectionResp = Record<string, string[]>;

type Props = Readonly<{
  totalProjects?: number;
  serviceSlug: string;
  hasLocation?: boolean;
}>;

export default async function ServiceBenefitsSection({
  totalProjects,
  serviceSlug,
  hasLocation = false,
}: Props) {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  let regions: MunicipalitiesByDirectionResp = {};

  try {
    const resp = await get<MunicipalitiesByDirectionResp>(
      GET_MUNICIPALITIES_BY_DIRECTION,
      { cache: "no-store" },
    );
    regions = resp.success && resp.data ? resp.data : {};
  } catch (error) {
    console.error("Failed to fetch municipalities by direction", error);
    regions = {};
  }

  return (
    <div className="w-full bg-white">
      <div className="w-full mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px] figmascreen:px-[322px] pt-[60px] figmascreen:pt-[90px]">
        <h2 className="text-titleMd md:text-titleXl font-bold text-obsidianBlack text-left xl:leading-[100%] xl:tracking-[0px]">
          {t("servicePageConstants.benefitsTitle")}
        </h2>

        <div className="w-full flex flex-col lg:flex-row gap-[20px] mt-[24px]">
          <BenefitCard
            icon={
              <ServiceRightArrowIcon className="w-[32px] h-[32px] text-deepTeal" />
            }
            title={t("servicePageConstants.benefitsCardVerifiedTitle")}
            description={t("homePageConstants.verifiedProfessionals")}
            className="w-full"
          />

          <BenefitCard
            icon={
              <ServiceFreeIcon className="w-[32px] h-[32px] text-deepTeal" />
            }
            title={t("servicePageConstants.benefitsCardFreeTitle")}
            description={t("servicePageConstants.benefitsCardFreeDescription")}
            className="w-full"
          />

          <BenefitCard
            icon={
              <ServiceCompletedIcon className="w-[32px] h-[32px] text-deepTeal" />
            }
            title={`${totalProjects ?? 0}`}
            description={t("servicePageConstants.completedJobs")}
            className="w-full"
          />
        </div>

        <div className={`mt-[60px] mb-[60px] ${hasLocation ? "mt-0" : ""}`}>
          {!hasLocation && (
            <>
              <h3 className="text-titleSm md:text-titleMd font-bold text-obsidianBlack text-left xl:leading-[100%] xl:tracking-[0px] mb-[24px]">
                {t("servicePageConstants.findHelpNearYou")}
              </h3>
              <BaseAccordion
                items={Object.entries(regions)?.map(([regionName, cities]) => ({
                  question: regionName,
                  content: (
                    <div className="flex flex-wrap gap-[12px]">
                      {cities?.map((city, cityIndex) => {
                        const citySlug = slugifySpaces(city);
                        const locationHref = `${routePath.service}/${serviceSlug}/${citySlug}`;
                        return (
                          <Link
                            key={`${regionName}-${city}-${cityIndex}`}
                            href={locationHref}
                            className="flex !items-start gap-[10px] px-[14px] py-[10px] rounded-[10px] bg-offWhite border-[2px] border-obsidianBlack border-opacity-10 text-obsidianBlack hover:bg-deepTeal hover:text-white transition-all duration-200 !justify-start text-left no-underline"
                          >
                            <LocationPinIcon className="w-[20px] h-[20px] flex-shrink-0" />
                            <span className="text-textBase text-left md:text-textMd font-light xl:leading-[100%] xl:tracking-[0px]">
                              {city}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ),
                  buttonExpandedClassName:
                    "border-0 rounded-t-[16px] bg-tealGreenPale",
                }))}
                defaultExpandedIndex={0}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
