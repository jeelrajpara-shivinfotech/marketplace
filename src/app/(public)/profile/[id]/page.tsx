import { pageTitles } from "@/components/constants/PageTitles";
import ProfessionalProfileHeader from "@/components/project/ProfessionalProfileHeader";
import ReviewContent from "@/components/project/ReviewContent";
import { fetchReviewsSSR } from "@/lib/api/ReviewApi";
import {
  fetchBusinessProfileSSR,
} from "@/lib/api/UserApi";
import { createMetadata } from "@/lib/metadata/metadataHelper";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const metadata = createMetadata(pageTitles.myProfilePageTitle)
const ProfessionalProfilePage = async ({ params }: PageProps) => {
  const { id } = await params;

  const [businessProfile, reviews] = await Promise.all([
    fetchBusinessProfileSSR(id),
    fetchReviewsSSR(id, {
      sortKey: "createdAt",
      sortValue: "desc",
      page: 1,
      limit: 10,
    }),
  ]);

  return (
    <div className="bg-mintUltraLight flex flex-col justify-center items-center ">
      <div className="min-h-screen max-w-container px-[20px] py-[30px] w-full md:w-[80%] flex flex-col justify-center">
        <ProfessionalProfileHeader
          businessProfile={businessProfile.data}
        />

        <div className="mt-[20px]">
          <ReviewContent
            showTitle
            showFilter={false}
            businessId={id}
            initialReviews={reviews.data}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfessionalProfilePage;