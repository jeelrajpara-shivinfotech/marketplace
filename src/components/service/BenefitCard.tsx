import React from "react";

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

const BenefitCard: React.FC<BenefitCardProps> = ({
  icon,
  title,
  description,
  className = "",
}) => {
  return (
    <div
      className={`bg-offWhite rounded-[16px] px-[24px] py-[16px] flex gap-[15px] ${className}`}
    >
      <div>{icon}</div>
      <div className="flex flex-col">
        <h3 className="text-titleSm md:text-titleMid font-600 text-obsidianBlack xl:leading-[32px] xl:tracking-[0px]">
          {title}
        </h3>
        <p className="text-textBase md:text-textLg font-extraLight text-obsidianBlack xl:leading-[32px] xl:tracking-[0px]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BenefitCard;
