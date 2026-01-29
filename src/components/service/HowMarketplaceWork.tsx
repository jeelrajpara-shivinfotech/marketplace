"use client";

import { getTranslationSync } from "@/i18n/i18n";
import HowItWorksCard from "../home/HowItWorksCard";
import BaseSlider from "../base/BaseSlider";
import { HomePageItem } from "@/types/homePage";
import { BaseImageURL } from "@/lib/api/ApiService";

interface HowItWorksStep {
  imageUrl: string;
  title: string;
  description: string;
}

const resolveImageUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${BaseImageURL}${path}`;
};

interface HowMarketplaceWorkProps {
  items: HomePageItem[];
}

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

const HowMarketplaceWork = ({ items }: HowMarketplaceWorkProps) => {

  const howItWorksSteps: HowItWorksStep[] = items?.map((item) => ({
    imageUrl: resolveImageUrl(item.image),
    title: item.title,
    description: item.description,
  }));

  return (
    <div className="w-full bg-tealGreenPale">
      <div className="relative w-full mx-auto max-w-container flex flex-col px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px] py-[10px] xs:py-[20px] md:py-[40px] desktop:py-[72px]">

        <h2 className="text-titleMid xxs:text-titleXl md:text-titleXxlPlus desktop:text-titleXxxl font-bold text-obsidianBlack text-center xl:leading-[100%] tracking-[0px] mb-[36px]">
          {t("servicePageConstants.howDoesItWork")}
        </h2>

        <div className="mb-[28px]">
          <BaseSlider
            items={howItWorksSteps}
            itemClassName="xxs:px-[12px] pb-[20px] mt-[50px]"
            renderItem={(step: HowItWorksStep) => (
              <HowItWorksCard
                imageUrl={step?.imageUrl}
                title={step?.title}
                description={step?.description}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default HowMarketplaceWork;
