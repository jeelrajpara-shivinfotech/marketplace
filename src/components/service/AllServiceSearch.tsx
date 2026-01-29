"use client";

import { useState } from "react";
import BaseSearchOptions, { SuggestionItem } from "../base/BaseSearchOptions";
import { post } from "@/lib/api/ServerApiService";
import { LIST_OF_SERVICE } from "@/lib/api/ApiRoutes";
import { routePath } from "../constants/RoutePath";
import {
  ServicePageBackground,
} from "@/assets/icons/CommonIcons";
import { getTranslationSync } from "@/i18n/i18n";
import { useRouter } from "next/navigation";

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

const AllServiceSearch = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      const response = await post<{ items: { _id?: string; name?: string }[] }>(
        LIST_OF_SERVICE,
        {
          type: "DETAILS",
          search: query,
        },
      );

      const items = response.data?.items || [];

      const mapped: SuggestionItem[] = items?.map((item) => ({
        value: item._id ?? "",
        label: item.name ?? "",
      }));

      setSuggestions(mapped);
    } catch (error) {
      console.error("Failed to fetch services for search", error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = () => {
    router.push(routePath.createProjectSelectService);
  };

  return (
    <div className="relative w-full mb-[10px] md:mb-[36px] pb-[36px] md:pb-[144px]">
      <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden">
        <div className="w-full h-full min-h-[300px] md:min-h-[400px]">
          <ServicePageBackground />
        </div>
      </div>

      <div className="w-full flex flex-col justify-center items-center mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px]">
        <h2 className="mt-[72px] mb-[20px] text-titleMid xss:text-titleXl md:text-titleXxlPlus desktop:text-titleXxxl font-bold text-obsidianBlack text-center xl:leading-[100%] tracking-[0px]">
          {t("servicePageConstants.allServices")}
        </h2>
        <p className="max-w-[700px] text-center text-textBase md:text-textLg font-bold text-obsidianBlack xl:leading-[32px] tracking-[0px] text-opacity-60">
          {t("servicePageConstants.allServicesDescription")}
        </p>
        <p className="max-w-[700px] text-center text-textBase md:text-textLg font-bold text-obsidianBlack xl:leading-[32px] tracking-[0px] text-opacity-60">
          {t("servicePageConstants.allServicesDescription2")}
        </p>
        <div className="w-full mx-auto px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[360px]">
          <div className="relative w-full mt-[24px]">
            <BaseSearchOptions
              placeholder={t("homePageConstants.whatDoYouNeedForYourHelp")}
              className="w-full bg-white text-textLg font-extraLight border-none text-darkGray placeholder:text-textLg placeholder:text-obsidianBlack rounded-[16px] pl-[20px] py-[20px] md:pl-[50px] pr-[90px] md:py-[34px] shadow-[0px_16px_32px_0px_#108A001A]"
              value={searchValue}
              onChange={setSearchValue}
              onSearch={handleSearch}
              suggestions={suggestions}
              loading={loading}
              onSelect={handleSelect}
              onButtonClick={handleSelect}
              showSearchButton={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllServiceSearch;
