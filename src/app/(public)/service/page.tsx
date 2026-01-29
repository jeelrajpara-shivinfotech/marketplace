import AllServiceList from "@/components/service/AllServiceList";
import AllServiceSearch from "@/components/service/AllServiceSearch";
import HowMarketplaceWork from "@/components/service/HowMarketplaceWork";
import {
  fetchHowItWorksData,
} from "@/lib/api/HomePageApi";
import { HomePageItem } from "@/types/homePage";

export default async function ServiceIndexPage() {
  const [howItWorksResp] = await Promise.all([
      fetchHowItWorksData(),
    ]);

    const howItWorksItems: HomePageItem[] =
      howItWorksResp.success && howItWorksResp.data ? howItWorksResp.data?.items : [];
  return (
    <>
      <div>
        <AllServiceSearch />
      </div>
      <div>
        <AllServiceList />
      </div>
      <div>
        <HowMarketplaceWork items={howItWorksItems} />
      </div>
    </>
  );
}
