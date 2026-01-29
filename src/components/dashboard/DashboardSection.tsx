"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/lib/store/store";
import { CreateProjectPlusIcon } from "@/assets/icons/CommonIcons";
import BaseButton from "@/components/base/BaseButton";
import BaseLoader from "@/components/base/BaseLoader";
import AddProjectIllustration from "@/assets/images/dashboard_add_icon.png";
import Image from "next/image";
import { getTranslationSync } from "@/i18n/i18n";
import ProjectCard from "../project/ProjectCard";
import { routePath } from "../constants/RoutePath";
import { useRouter } from "next/navigation";
import { ListOfActiveProject } from "@/lib/api/DashboardApi";
import { formatDate } from "../constants/Common";
import PaginationInfo from "../common/PaginationInfo";

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

const DashboardSection = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
    const [limit, setLimit] = useState(10);
    const [isLoadingMore, setIsLoadingMore] = useState  (false);

  const { activeProjects, loadingActiveProjects } = useSelector(
    (state: RootState) => state.dashboard
  );

  const handleLoadMore = async () => {
    if (isLoadingMore) return;

    setIsLoadingMore(true);
    const newLimit = limit + 10;

    try {
      setLimit(newLimit);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    dispatch(
      ListOfActiveProject({
        payload: {
          page: 1,
          limit: 10,
          sortKey: "createdAt",
          sortValue: "desc",
        },
      })
    );
  }, [dispatch]);

  const customerProjects = activeProjects?.items || [];

  const renderDashboardContent = () => {
    if (loadingActiveProjects) {
      return (
        <div className="flex min-h-[40vh] items-center justify-center p-5">
          <BaseLoader size="xl" color="text-deepTeal" />
        </div>
      );
    }

    if (customerProjects.length > 0) {
      return (
        <div className="">
          {customerProjects?.map((project, index) => (
            <ProjectCard
              key={project?._id}
              _id={project?._id || ""}
              project_id={project?.project_id || ""}
              title={project?.title || ""}
              category={project?.category?.name || ""}
              description={project?.description || ""}
              location={project?.village_name|| ""}
              timestamp={formatDate(project?.createdAt)}
              status={project?.status || ""}
              nonInteractive
              isLast={index === customerProjects.length - 1}
            />
          ))}
        </div>
      );
    }

    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center space-y-4">
        <div className="relative">
          <Image
            src={AddProjectIllustration}
            alt={t("dashboardCardConstants.dashboardNoProjectImageAlt")}
          />

          <BaseButton
            startIcon={<CreateProjectPlusIcon />}
            onClick={() => router.push(routePath.createProjectSelectService)}
            className="absolute left-1/2 bottom-0 h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-deepTeal p-0 focus:ring-0 xl:leading-[100%] xl:tracking-[0px]"
          />
        </div>

        <p className="text-xl fullhd:text-titleMd text-obsidianBlack opacity-50 xl:leading-[100%] xl:tracking-[0px]">
          {t("dashboardCardConstants.dashboardCardNoActiveProject")}
        </p>

        <BaseButton
          startIcon={<CreateProjectPlusIcon />}
          className="px-[17px] py-[10px] rounded-lg bg-deepTeal text-sm fullhd:text-textLg focus:ring-0 xl:leading-[100%] xl:tracking-[0px]"
          label={t("dashboardCardConstants.dashboardNewProjectButtonText")}
          onClick={() => router.push(routePath.createProjectSelectService)}
        />
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="rounded-[16px] bg-white shadow-[0px_0px_32px_0px_rgba(16,138,0,0.1)]]">
        <div className="flex items-center justify-between gap-4 border-solid border-0 border-b border-graySoft border-opacity-40 p-5">
          <div className="text-xl fullhd:text-titleMd font-light text-obsidianBlack">
            {t("dashboardHeaderPageConstants.headerCardTitleActiveProjects")}
          </div>
        </div>

        {renderDashboardContent()}
        <PaginationInfo
          currentCount={activeProjects?.items?.length ?? 0}
          totalCount={activeProjects?.totalCount ?? 0}
          itemLabel={t(
            "dashboardHeaderPageConstants.headerCardTitleActiveProjects"
          )}
          onLoadMore={handleLoadMore}
          isLoadingMore={isLoadingMore}
          className="p-[20px]"
        />
      </div>
    </div>
  );
};

export default DashboardSection;
