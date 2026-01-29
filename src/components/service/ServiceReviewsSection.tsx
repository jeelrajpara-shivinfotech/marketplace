import TestimonialSlider from "@/components/home/TestimonialSlider";
import type { Testimonial } from "@/components/home/WhatCustomersSaySection";
import { getTranslationSync } from "@/i18n/i18n";

interface ServiceReviewsSectionProps {
  testimonials?: Testimonial[];
}

const ServiceReviewsSection = ({
  testimonials,
}: ServiceReviewsSectionProps) => {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  const hasReviews = testimonials && testimonials.length > 0;

  return (
    <div className="w-full bg-white my-[100px]">
      <div className="w-full mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px]">
        <h2 className="text-titleMid xss:text-titleXl md:text-titleXxlPlus desktop:text-titleXxxl mb-[36px] font-bold text-obsidianBlack text-left xl:leading-[100%] xl:tracking-[0px]">
          {t("servicePageConstants.reviewsTitle")}
        </h2>

        {hasReviews ? (
          <TestimonialSlider testimonials={testimonials} />
        ) : (
          <div className="w-full py-[60px] text-center">
            <p className="text-textBase md:text-textLg font-light text-obsidianBlack/60 xl:leading-[32px]">
              {t("servicePageConstants.noReviewsYet")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceReviewsSection;
