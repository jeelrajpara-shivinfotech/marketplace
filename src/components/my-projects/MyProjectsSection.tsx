"use client";

import { useState, useEffect } from "react";
import BaseTabs from "@/components/base/BaseTab";
import {
  commonLabels,
  formatDistanceToNowClean,
} from "@/components/constants/Common";
import { getTranslationSync } from "@/i18n/i18n";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { RootState } from "@/lib/store/store";
import BaseButton from "../base/BaseButton";
import ProjectCard from "../project/ProjectCard";
import { ProjectCardProps } from "@/types/project";
import BaseLoader from "../base/BaseLoader";
import PaginationInfo from "../common/PaginationInfo";
import ProjectDetailsModal from "../project/ProjectDetailsModal";
import {
  ListOfMyProjectBusiness,
  ListOfMyProjectCustomer,
  ListOfProjectPayload,
} from "@/lib/api/ProjectApi";
import AddReviewModal from "../project/AddReviewModal";


export default function MyProjectsSection() {
  const t = (key: string) => getTranslationSync?.(key);
  const dispatch = useAppDispatch();
  const role = useAppSelector((state: RootState) => state.auth.role);

  const customerCount = useAppSelector(
    (state: RootState) => state?.project?.myProjectsCustomer?.count
  );

  const businessProjectItems = useAppSelector(
    (state: RootState) => state?.project?.myProjectsBusiness?.items ?? []
  );
  const businessTotalCount = useAppSelector(
    (state: RootState) => state?.project?.myProjectsBusiness?.totalCount ?? 0
  );
  const offerItems = useAppSelector(
    (state: RootState) => state.project.receivedOffers?.items ?? []
  );
  const customerProjectItems = useAppSelector(
    (state: RootState) => state?.project?.myProjectsCustomer?.items ?? []
  );
  const customerTotalCount = useAppSelector(
    (state: RootState) => state?.project?.myProjectsCustomer?.totalCount ?? 0
  );
  const isLoading = useAppSelector(
    (state: RootState) => state?.auth?.loading ?? false
  );

  const isBusinessUI = role === commonLabels?.businessRole;
  const isCustomerUI = role === commonLabels?.customerRole;
  const businessId = offerItems[0]?.business_id;
  const projectItems = isBusinessUI
    ? businessProjectItems
    : customerProjectItems;
  const totalCount = isBusinessUI ? businessTotalCount : customerTotalCount;
  const customerstatusTabs = [
    {
      label: t?.("myProjectsPageConstants.myProjectsCardAll"),
      value: commonLabels.allValue,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardPublished"),
      value: commonLabels.publishedValue,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardAssigned"),
      value: commonLabels.assignedValue,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardCompleted"),
      value: commonLabels.completedValue,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardCancelled"),
      value: commonLabels.cancelledValue,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardDeleted"),
      value: commonLabels.deletedValue,
    },
  ];
  const businessStatusTabs = [
    {
      label: t?.("myProjectsPageConstants.myProjectsCardAll"),
      value: commonLabels.all,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardPublished"),
      value: commonLabels.published,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardAssigned"),
      value: commonLabels.assigned,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardCompleted"),
      value: commonLabels.completed,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardDeleted"),
      value: commonLabels.deleted,
    },
  ];

  const statusTabs = isBusinessUI ? businessStatusTabs : customerstatusTabs;
  const [activeIndex, setActiveIndex] = useState(0);
  const [limit, setLimit] = useState(10);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCardProps | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(undefined);

  const activeTabValue = statusTabs?.[activeIndex]?.value;

  const capitalizeFirstLetter = (text?: string | null) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const getStatusForPayload = (tabValue: string): string | undefined => {
    // Handle business role status mapping
    if (isBusinessUI) {
      switch (tabValue) {
        case commonLabels?.all:
          return undefined;
        case commonLabels?.published:
          return commonLabels.publishedValue;
        case commonLabels?.assigned:
          return commonLabels.assignedValue;
        case commonLabels?.completed:
          return commonLabels.completedValue;
        case commonLabels?.cancelled:
          return commonLabels.cancelledValue;
        case commonLabels?.deleted:
          return commonLabels.deletedValue;
        default:
          return undefined;
      }
    }
    // Handle customer role status mapping
    else {
      switch (tabValue) {
        case commonLabels?.allValue:
          return undefined;
        case commonLabels?.publishedValue:
          return commonLabels.publishedValue;
        case commonLabels?.assignedValue:
          return commonLabels.assignedValue;
        case commonLabels?.completedValue:
          return commonLabels.completedValue;
        case commonLabels?.cancelledValue:
          return commonLabels.cancelledValue;
        case commonLabels?.deletedValue:
          return commonLabels.deletedValue;
        default:
          return undefined;
      }
    }
  };

  const handleProjectClick = (project: ProjectCardProps) => {
    setSelectedProject(project);
    setIsModalVisible(true);
  };

  const handleAddReviewClick = (projectId: string) => {
    setIsReviewModalOpen(true);
    setSelectedProjectId(projectId)
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedProject(null);
    fetchProjects();
  };

  const handleReviewModalClose = () => {
    setIsReviewModalOpen(false);
  }

  const fetchProjects = (limitValue = limit) => {
    const status = getStatusForPayload(activeTabValue);

    const payload: ListOfProjectPayload = {
      sortKey: "_id",
      sortValue: "desc",
      page: 1,
      limit: limitValue,
    };

    if (status) {
      payload.status = status;
    }

    if (isBusinessUI) {
      dispatch(ListOfMyProjectBusiness({ payload }));
    } else {
      dispatch(ListOfMyProjectCustomer({ payload }));
    }
  };

  const fetchMoreProjects = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    const newLimit = limit + 10;
    const status = getStatusForPayload(activeTabValue);
    const payload: ListOfProjectPayload = {
      sortKey: "_id",
      sortValue: "desc",
      page: 1,
      limit: newLimit,
    };
    if (status) {
      payload.status = status;
    }
    try {
      if (isBusinessUI) {
        await dispatch(ListOfMyProjectBusiness({ payload }));
      } else {
        await dispatch(ListOfMyProjectCustomer({ payload }));
      }
      setLimit(newLimit);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    setLimit(10);
    fetchProjects(10);
  }, [activeTabValue, isBusinessUI, isCustomerUI]);

  const renderProjectsContent = () => {
    if (isLoading && !isLoadingMore) {
      return (
        <div className="flex items-center justify-center mt-[20px] min-h-screen">
          <BaseLoader size="lg" />
        </div>
      );
    }

    if (projectItems?.length > 0) {
      return (
        <div>
          {projectItems?.map((project, index) => {
            const isDeletedProject =
              project?.status === commonLabels.deletedValue ||
              project?.status === commonLabels.deleted;
            const cardProject: ProjectCardProps = {
              _id: project?._id ?? "",
              project_id: project?.project_id ?? "",
              title: project?.title ?? "",
              description: project?.description ?? "",
              category: project?.category?.name ?? "",
              location: project?.village_name ?? "",
              timestamp: formatDistanceToNowClean(project?.createdAt ?? "", {
                addSuffix: true,
              }),
              status: project?.status,
              disabled: isDeletedProject,
              isLast: index === projectItems?.length - 1,
              showReviewButton:
                project?.status === commonLabels.completedValue &&
                project?.review_added === false,
              onAddReviewClick: handleAddReviewClick,
            };

            return (
              <div // NOSONAR
                key={project?._id ?? index}
                onClick={
                  isDeletedProject
                    ? undefined
                    : () => handleProjectClick(cardProject)
                }
              >
                <ProjectCard {...cardProject} />
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <div className="flex items-center justify-center px-[10px] sm:px-[16px] min-h-screen">
        <p className="text-obsidianBlack text-textBase fullhd:text-titleSm font-light text-center">
          {t("commonConstants.noResultsFound")}
        </p>
      </div>
    );
  };
  return (
    <div
      className={`rounded-[16px] ${
        isBusinessUI
          ? "bg-white overflow-hidden shadow-[0px_8px_16px_0px_#108A0008]"
          : ""
      }`}
    >
      {isBusinessUI && (
        <div className="pb-0 p-[20px] border-0 border-b border-solid border-obsidianBlack border-opacity-5 bg-white">
          <BaseTabs
            tabs={businessStatusTabs?.map((t) =>
              capitalizeFirstLetter(t?.label)
            )}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
          />
        </div>
      )}
      <div className="flex min-h-screen flex-col lg:flex-row gap-[16px]">
        {isCustomerUI && (
          <div className="bg-white rounded-[16px] pt-[16px] overflow-hidden lg:w-[380px] fullhd:w-[480px]">
            <div className="flex flex-col md:block gap-2 shadow-[0px_8px_16px_0px_#108A0008]">
              {customerstatusTabs?.map((tab, index) => {
                const key = tab.value as keyof typeof customerCount;
                const tabCount = customerCount?.[key] ?? 0;
                return (
                  <BaseButton
                    key={tab?.value}
                    onClick={() => setActiveIndex(index)}
                    className={`shrink-0 md:w-full border-0 !justify-start px-[10px] xs:px-[10px] sm:px-[20px] py-[16px] md:px-[30px] rounded-none text-textSm fullhd:text-textLg font-light transition-all xl:leading-[100%] xl:tracking-[0.3px] space-y-[1px] ${
                      activeIndex === index
                        ? "bg-deepTeal bg-opacity-[0.03] text-deepTeal border-solid border-b-0 border-l-4 border-deepTeal"
                        : "text-obsidianBlack bg-white"
                    }`}
                  >
                    {capitalizeFirstLetter(tab?.label)} ({tabCount})
                  </BaseButton>
                );
              })}
            </div>
          </div>
        )}

        <div
          className={`bg-white w-full ${
            isCustomerUI ? "rounded-[16px] p-[24px]" : "py-[24px] px-[20px]"
          }`}
        >
          {renderProjectsContent()}
          {!isLoading && projectItems?.length > 0 && (
            <PaginationInfo
              currentCount={projectItems?.length ?? 0}
              totalCount={totalCount}
              itemLabel={t("projectsPageConstants.projects")}
              onLoadMore={fetchMoreProjects}
              isLoadingMore={isLoadingMore}
              className="mt-[20px]"
            />
          )}
        </div>
      </div>
      <ProjectDetailsModal
        visible={isModalVisible}
        onHide={handleCloseModal}
        project={selectedProject}
      />
      <AddReviewModal
        visible={isReviewModalOpen}
        onHide={handleReviewModalClose}
        projectId={selectedProjectId}
        businessId={businessId}
      />
    </div>
  );
}
