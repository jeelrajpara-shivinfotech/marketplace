import BaseButton from "../base/BaseButton";
import { getTranslationSync } from "@/i18n/i18n";

type Props = Readonly<{
  title?: string;
  description?: string;
}>;

export default function HousingCooperativesSection({
  title,
  description,
}: Props) {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  return (
    <div className="w-full pt-10 bg-gradient-to-br from-aquaMist via-white to-teal-50 pb-[50px] md:pb-0 overflow-hidden">
      <div className="relative w-full mx-auto max-w-container flex flex-col items-center justify-between p-[20px] xs:p-[40px] md:px-[80px] md:py-[50px] desktop:px-[152px] desktop:py-[77px]">
        <h2 className="max-w-[740px] text-center text-titleXl xs:text-titleXxlPlusPlus md:text-titleXxxl font-bold text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
          {title ?? ""}
        </h2>

        <p className="text-textMd md:text-textLg text-obsidianBlack mt-[10px] mb-[18px] font-extraLight xl:leading-[32px] xl:tracking-[0px]">
          {description ?? ""}
        </p>

        <BaseButton
          label={t("servicePageConstants.knowMore")}
          className="py-[15px] px-[15px] sm:px-[25px] bg-deepTeal text-whitePrimary rounded-[8px] text-textBase font-medium xl:leading-[24px] xl:tracking-[0px]"
        />
      </div>
    </div>
  );
}
