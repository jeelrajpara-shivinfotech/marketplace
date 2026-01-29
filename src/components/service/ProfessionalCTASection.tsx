import BecomeAProfessionalButton from "@/components/home/BecomeAProfessionalButton";
import { getTranslationSync } from "@/i18n/i18n";

export default function ProfessionalCTASection() {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  return (
    <div className="w-full bg-white">
      <div className="w-full mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px]">
        <div className="w-full bg-deepTeal rounded-[16px] px-[20px] xs:px-[30px] md:px-[40px] py-[40px] md:py-[53px] flex flex-col items-center justify-center text-center">
          <h2 className="text-titleMid xxs:text-titleXl md:text-titleXxxl font-bold text-white xl:leading-[48px] xl:tracking-[0px]">
            {t("servicePageConstants.professionalCtaTitle")}
          </h2>

          <p className="text-textBase md:text-textLg font-extraLight text-white my-[28px] xl:leading-[26px] xl:tracking-[0px]">
            {t("servicePageConstants.professionalCtaDescription")}
          </p>

          <BecomeAProfessionalButton
            label={t("homePageConstants.registerAsAProfessional")}
            className="text-textSm md:text-textBase font-medium bg-white text-deepTeal border-none cursor-pointer rounded-[8px] py-[15px] px-[25px] md:px-[39px] xl:leading-[24px] xl:tracking-[0px] items-center justify-center"
          />
        </div>
      </div>
    </div>
  );
}
