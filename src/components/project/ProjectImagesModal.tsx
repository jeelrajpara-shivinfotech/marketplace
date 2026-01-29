"use client";

import React from "react";
import BaseModal from "../base/BaseModal";
import ImageGallerySlider from "../base/Imagegalleryslider";
import { getTranslationSync } from "@/i18n/i18n";
import { handleImagePreview } from "@/components/constants/Common";

const t = (key: string, params?: Record<string, string>) =>
  getTranslationSync(key, params);

interface ProjectImagesModalProps {
  visible: boolean;
  onHide: () => void;
  images: string[];
  title?: string;
  project_id?: string;
}

const ProjectImagesModal: React.FC<ProjectImagesModalProps> = ({
  visible,
  onHide,
  images,
  title,
  project_id,
}) => {
  const headerContent = (
    <div className="w-full">
      <h2 className="text-obsidianBlack text-textBase sm:text-textLg fullhd:text-titleSm font-light xl:leading-[100%] xl:tracking-[0px]">
        {t("projectDetailsPageConstants.infoCardimagesAttached")} {" "}
        {project_id && (
          <>
            - {t("projectDetailsPageConstants.projectNumberPrefix")} {" "}
            {project_id}
          </>
        )}
      </h2>
    </div>
  );

  return (
    <BaseModal
      visible={visible}
      onHide={onHide}
      header={headerContent}
      footer={null}
      maxWidth="900px"
      className="w-full"
      showCloseIcon={true}
      headerClassName="p-4 sm:p-5 border-b border-gray-200"
    >
      <div className="p-[16px] sm:p-[20px]">
        <ImageGallerySlider
          images={images}
          renderImageUrl={(imagePath) => handleImagePreview({ imagePath })}
          title={title}
        />
      </div>
    </BaseModal>
  );
};

export default ProjectImagesModal;