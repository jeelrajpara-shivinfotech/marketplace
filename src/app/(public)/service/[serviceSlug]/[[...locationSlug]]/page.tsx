import HomeHeader from "@/components/common/HomeHeader";
import ServiceMainSection from "@/components/service/ServiceMainSection";
import ServiceBenefitsSection from "@/components/service/ServiceBenefitsSection";
import ServiceDetailsSection from "@/components/service/ServiceDetailsSection";
import HousingCooperativesSection from "@/components/service/HousingCooperativesSection";
import ServiceReviewsSection from "@/components/service/ServiceReviewsSection";
import ProfessionalCTASection from "@/components/service/ProfessionalCTASection";
import FAQSection from "@/components/home/FAQSection";
import InspirationSection from "@/components/home/InspirationSection";
import HomeFooter from "@/components/common/HomeFooter";
import type { Testimonial } from "@/components/home/WhatCustomersSaySection";
import {
  unslugifySpaces,
  handleImagePreview,
} from "@/components/constants/Common";
import { fetchFaqsData, fetchInspirationData } from "@/lib/api/HomePageApi";
import { get } from "@/lib/api/ServerApiService";
import { VIEW_SERVICE } from "@/lib/api/ApiRoutes";
import { FAQItem, HomePageItem } from "@/types/homePage";

export const dynamic = "force-dynamic";

type ServiceViewResp = {
  category_name?: string;
  section1?: {
    title?: string;
    description?: string;
    location_description?: string;
  };
  section2?: {
    html?: string;
  };
  section3?: {
    html?: string;
  };
  section4?: {
    title?: string;
    description?: string;
  };
  section5?: {
    html?: string;
  };
  total_projects?: number;
  reviews?: Array<{
    customer: {
      name: string;
      profile_image: string | null;
    };
    rating: number;
    review_text: string;
    createdAt: string;
  }>;
};

type Props = Readonly<{
  params: Promise<{
    serviceSlug: string;
    locationSlug?: string[];
  }>;
}>;

export default async function ServicePage({ params }: Props) {
  const [inspirationResp, faqsResp] = await Promise.all([
    fetchInspirationData(),
    fetchFaqsData(),
  ]);
  const resolvedParams = await params;
  const serviceName = unslugifySpaces(resolvedParams.serviceSlug);
  const locationName = resolvedParams.locationSlug?.[0];

  let categoryName: string | undefined;
  let section1: ServiceViewResp["section1"] | undefined;
  let section2: ServiceViewResp["section2"] | undefined;
  let section3: ServiceViewResp["section3"] | undefined;
  let section4: ServiceViewResp["section4"] | undefined;
  let section5: ServiceViewResp["section5"] | undefined;
  let totalProjects: number | undefined;
  let reviews: Testimonial[] = [];
  let descriptionHtml: string | undefined;

  try {
    const encodedServiceName = encodeURIComponent(serviceName);
    let apiEndpoint = VIEW_SERVICE(encodedServiceName);
    let municipalityName: string | undefined;

    if (locationName) {
      municipalityName = unslugifySpaces(locationName);
      apiEndpoint = `${apiEndpoint}?municipalityName=${encodeURIComponent(
        municipalityName,
      )}`;
    }

    const serviceResp = await get<ServiceViewResp>(apiEndpoint, {
      cache: "no-store",
    });
    const serviceData = serviceResp.success ? serviceResp.data : undefined;

    categoryName = serviceData?.category_name;
    section1 = serviceData?.section1;
    section2 = serviceData?.section2;
    section3 = serviceData?.section3;
    section4 = serviceData?.section4;
    section5 = serviceData?.section5;
    totalProjects = serviceData?.total_projects;

    if (locationName && municipalityName && section1?.location_description) {
      descriptionHtml = section1.location_description.replaceAll(
        "{{location_name}}",
        municipalityName,
      );
    } else {
      descriptionHtml = section1?.description;
    }

    reviews =
      serviceData?.reviews?.map((review) => {
        const imageUrl = handleImagePreview({
          imagePath: review.customer.profile_image,
        });

        return {
          rating: review.rating,
          text: review.review_text,
          name: review.customer.name,
          date: new Date(review.createdAt).toLocaleDateString("no-NO"),
          imageUrl: imageUrl ?? "",
        };
      }) ?? [];
  } catch (error) {
    console.error("Failed to fetch service data", error);
    categoryName = undefined;
    section1 = undefined;
    section2 = undefined;
    section3 = undefined;
    section4 = undefined;
    section5 = undefined;
    totalProjects = undefined;
    reviews = [];
    descriptionHtml = undefined;
  }

  const inspirationItems: HomePageItem[] =
    (inspirationResp.success ? inspirationResp.data?.items : undefined) ?? [];

  const faqsItems: FAQItem[] =
    (faqsResp.success ? faqsResp.data?.items : undefined) ?? [];

  return (
    <div>
      <HomeHeader />
      <ServiceMainSection
        categoryName={categoryName}
        title={section1?.title}
        descriptionHtml={descriptionHtml}
      />
      <ServiceBenefitsSection
        totalProjects={totalProjects}
        serviceSlug={resolvedParams.serviceSlug}
        hasLocation={!!locationName}
      />
      {section2?.html && (
        <ServiceDetailsSection
          html={section2.html}
          className="py-[40px] figmascreen:py-[60px]"
        />
      )}
      {section3?.html && (
        <ServiceDetailsSection
          html={section3.html}
          bgColor="bg-white"
          className="py-[40px] figmascreen:py-[60px]"
        />
      )}
      {section4?.title && (
        <HousingCooperativesSection
          title={section4.title}
          description={section4?.description}
        />
      )}
      {section5?.html && (
        <ServiceDetailsSection
          html={section5.html}
          bgColor="bg-white"
          className="pt-[40px] figmascreen:pt-[60px]"
        />
      )}
      <ServiceReviewsSection testimonials={reviews} />
      <ProfessionalCTASection />
      <FAQSection faqs={faqsItems} />
      <InspirationSection items={inspirationItems} />
      <HomeFooter />
    </div>
  );
}
