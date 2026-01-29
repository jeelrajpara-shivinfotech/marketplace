import BaseInput from "@/components/base/BaseInput";
import BaseButton from "@/components/base/BaseButton";
import { getTranslationSync } from "@/i18n/i18n";
import { inputPlaceHolder } from "@/components/constants/Validation";

type Props = Readonly<{
  categoryName?: string;
  title?: string;
  descriptionHtml?: string;
}>;

export default function ServiceMainSection({
  categoryName,
  title,
  descriptionHtml,
}: Props) {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  const labelClassName =
    "text-obsidianBlack text-textSm fullhd:text-titleSm mb-[4px] xl:leading-[20px] space-y-[12px] xl:tracking-[0%]";
  const className =
    "font-light text-textBase fullhd:text-titleSm placeholder:fullhd:text-titleSm px-[22px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-stoneGray placeholder:text-opacity-50 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";

  return (
    <div className="w-full pt-10 bg-gradient-to-br from-aquaMist via-white to-teal-50 pb-[50px] md:pb-0 overflow-hidden">
      <div className="relative w-full mx-auto max-w-container flex flex-col xl:flex-row items-center justify-between p-[20px] xs:p-[40px] md:px-[80px] md:py-[50px] desktop:px-[152px] desktop:py-[77px]">
        <div className="relative flex flex-col w-full xl:max-w-[50%] z-10 mt-[50px] xl:mt-[80px] mb-[40px]">
          <h1 className="font-bold text-titleMid text-deepTeal xl:leading-[100%] xl:tracking-[0px]">
            {categoryName?.toUpperCase() ?? ""}
          </h1>
          <h1 className="relative mt-[10px] text-titleMid xxs:text-titleXl sm:text-titleXxl md:text-titleXxlPlus xl:text-titleHuge font-bold text-obsidianBlack xl:leading-[72px] xl:tracking-[-1px]">
            {title ?? ""}
          </h1>

          <div
            className="text-textMd md:text-textLg font-extraLight text-obsidianBlack mt-[20px] mb-[24px] xl:leading-[32px] xl:tracking-[0px]"
            dangerouslySetInnerHTML={{
              __html: descriptionHtml ?? "",
            }}
          />

          <div className="flex flex-col gap-[10px]">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center gap-[16px]">
                <div className="w-[36px] h-[36px] flex-shrink-0 rounded-[10px] bg-white text-obsidianBlack flex items-center justify-center font-light text-textLg xl:leading-[100%] xl:tracking-[0px]">
                  {num}
                </div>
                <p className="text-textMd md:text-textLg font-light text-obsidianBlack xl:leading-[100%] xl:tracking-[0px] flex-1">
                  {t("servicePageConstants.stepDescription")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full xl:max-w-[50%] flex justify-center xl:justify-end items-center z-10 mt-[50px] xl:mt-[80px] mb-[20px]">
          <div className="w-full max-w-[500px] bg-white rounded-[16px] px-[30px] py-[20px] shadow-md">
            <div className="flex flex-col gap-[26px]">
              <BaseInput
                name="service_name"
                label={t("registerLabel.name")}
                placeholder={inputPlaceHolder(t("registerLabel.name"))}
                labelClassName={labelClassName}
                className={className}
                fullWidth
              />

              <BaseInput
                name="service_email"
                label={t("logInLabel.email")}
                type="email"
                placeholder={inputPlaceHolder(t("logInLabel.email"))}
                labelClassName={labelClassName}
                className={className}
                fullWidth
              />

              <BaseInput
                name="service_description"
                label={t("servicePageConstants.formHelpLabel")}
                type="textarea"
                rows={9}
                placeholder={inputPlaceHolder(t("servicePageConstants.formHelpLabel"))}
                labelClassName={labelClassName}
                className={className}
                fullWidth
              />

              <BaseButton className="bg-deepTeal border-none cursor-pointer rounded-[8px] py-[15px] px-[15px] sm:px-[25px] text-textSm md:text-textBase font-medium text-white items-center justify-center xl:leading-[24px] tracking-[0px]">
                {t("homePageConstants.postAProjectFree")}
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
