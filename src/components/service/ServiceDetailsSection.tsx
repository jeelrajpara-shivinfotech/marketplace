type Props = Readonly<{
  html?: string;
  bgColor?: "bg-offWhite" | "bg-white";
  className?: string;
}>;

export default function ServiceDetailsSection({
  html,
  bgColor = "bg-offWhite",
  className = "",
}: Props) {
  if (!html) {
    return null;
  }

  return (
    <div className={`w-full ${bgColor} ${className}`}>
      <div className="w-full mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px] figmascreen:px-[322px]">
        <div
          className="text-obsidianBlack [&_h1]:text-titleMid [&_h1]:md:text-titleXl [&_h1]:lg:text-titleXxlPlus [&_h1]:xl:text-titleXxxl [&_h1]:mb-[20px] [&_h1]:font-bold [&_h1]:xl:leading-[100%] [&_h1]:xl:tracking-[0px] [&_h2]:text-titleXl [&_h2]:md:text-titleXxl [&_h2]:lg:text-titleXxlPlus [&_h2]:xl:text-titleXxlPlusPlus [&_h2]:mb-[20px] [&_h2]:font-bold [&_h2]:xl:leading-[100%] [&_h2]:xl:tracking-[0px] [&_h3]:text-titleMd [&_h3]:md:text-titleXl [&_h3]:mb-[20px] [&_h3]:font-bold [&_h3]:xl:leading-[100%] [&_h3]:xl:tracking-[0px] [&_p]:text-textBase [&_p]:md:text-textMd [&_p]:lg:text-textLg [&_p]:mb-[20px] [&_p]:font-extraLight [&_p]:xl:leading-[32px] [&_p]:xl:tracking-[0px] [&_ul]:list-none [&_ul]:pl-0 [&_li]:text-textBase [&_li]:md:text-textMd [&_li]:lg:text-textLg [&_li]:mb-[10px] [&_li]:font-extraLight [&_li]:xl:leading-[100%] [&_li]:xl:tracking-[0px] [&_li]:pl-[20px] [&_li]:relative [&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:left-[2px] [&_li]:before:top-[5px] [&_li]:before:w-[10px] [&_li]:before:h-[10px] [&_li]:before:rounded-full [&_li]:before:bg-deepTeal"
          dangerouslySetInnerHTML={{
            __html: html,
          }}
        />
      </div>
    </div>
  );
}
