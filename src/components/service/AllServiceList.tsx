"use client";

import { useState, useEffect } from "react";
import service_men_image from "@/assets/images/service_men_image.png";
import { LIST_OF_SERVICE } from "@/lib/api/ApiRoutes";
import { post } from "@/lib/api/ServerApiService";
import { routePath } from "../constants/RoutePath";
import Link from "next/link";
import PaginationInfo from "../common/PaginationInfo";
import { getTranslationSync } from "@/i18n/i18n";
import BaseLoader from "../base/BaseLoader";
import { BaseImageURL } from "@/lib/api/ApiService";
import SafeImage from "../common/SafeImage";
import { slugifySpaces } from "../constants/Common";

interface ServiceItem {
  _id?: string;
  name?: string;
  category_image?: string;
}

interface ServiceResponse {
  items: ServiceItem[];
  totalCount: number;
}

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

const AllServiceList = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const limit = 12;

  const fetchServices = async (pageNumber: number, isLoadMore = false) => {
    try {
      if (isLoadMore) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }

      const response = await post<ServiceResponse>(
        LIST_OF_SERVICE,
        {
          page: pageNumber,
          limit,
        },
        { cache: "no-store" }
      );

      if (response?.data) {
        if (isLoadMore) {
          setServices((prev) => [...prev, ...(response.data?.items || [])]);
        } else {
          setServices(response.data.items || []);
        }

        setTotalCount(response.data.totalCount || 0);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchServices(1);
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchServices(nextPage, true);
  };

  if (isLoading && services.length === 0) {
    return (
      <div className="w-full bg-white mb-[50px] md:mb-[134px]">
        <div className="w-full flex flex-col justify-center items-center mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px]">
          <h2 className="text-titleMid xss:text-titleXl md:text-titleXxlPlus desktop:text-titleXxxl font-bold text-obsidianBlack text-center xl:leading-[100%] tracking-[0px] mb-[36px]">
            {t("servicePageConstants.whatServiceTitle")}
          </h2>
          <div className="w-full flex justify-center">
            <BaseLoader size="xl" color="text-deepTeal" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white mb-[50px] md:mb-[72px]">
      <div className="w-full flex flex-col justify-center items-center mx-auto max-w-container px-[20px] xs:px-[40px] md:px-[80px] desktop:px-[152px]">
        <h2 className="text-titleMid xss:text-titleXl md:text-titleXxlPlus desktop:text-titleXxxl font-bold text-obsidianBlack text-center xl:leading-[100%] tracking-[0px] mb-[36px]">
          {t("servicePageConstants.whatServiceTitle")}
        </h2>

        <div className="flex flex-wrap gap-[10px] md:gap-[20px] w-full">
          {services?.map((service, index) => {
            const serviceSlug = service?.name
              ? slugifySpaces(service.name)
              : "";
            const imageUrl = service?.category_image
              ? `${BaseImageURL}${service.category_image}`
              : service_men_image;
            return (
              <Link
                key={`${service._id}-${index}`}
                href={`${routePath.service}/${serviceSlug}`}
                className="w-full sm:w-[calc((100%-10px)/2)] md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] flex items-center justify-between px-[8px] py-[16px] xss:p-[14px] md:p-[16px] rounded-[16px] bg-tealGreenPale hover:bg-tealGreenLight transition-colors cursor-pointer gap-[20px] md:gap-[91px] no-underline"
              >
                <div className="flex items-center gap-[12px] md:gap-[16px] flex-1">
                  <div className="flex-shrink-0">
                    <SafeImage
                      src={imageUrl}
                      alt={service?.name ?? "service"}
                      className="w-[60px] h-[60px] rounded-[12px]"
                      width={60}
                      height={60}
                    />
                  </div>
                  <span className="text-textLg md:text-xl font-light text-obsidianBlack xl:leading-[32px] tracking-[0px]">
                    {service?.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {totalCount > limit && (
          <div className="mt-8 w-full flex justify-center">
            <PaginationInfo
              currentCount={services.length}
              totalCount={totalCount}
              itemLabel={t("projectsPageConstants.service")}
              onLoadMore={handleLoadMore}
              isLoadingMore={isLoadingMore}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AllServiceList;
