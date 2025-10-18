import { CampaignSidebar } from "@/sections/CampaignMainContent/components/CampaignSidebar";
import { CampaignContentArea } from "@/sections/CampaignMainContent/components/CampaignContentArea";

export const CampaignMainContent = () => {
  return (
    <div className="flex h-[calc(100vh-100px)]">
      <CampaignSidebar />
      <CampaignContentArea />
    </div>
  );
};
