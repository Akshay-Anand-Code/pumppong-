import React from 'react';
import { Navbar } from "@/sections/Header/components/Navbar";
import { CampaignMainContent } from "@/sections/CampaignMainContent";

export const CampaignPage = () => {
  return (
    <div className="min-h-screen bg-amber-100">
      <Navbar />
      <CampaignMainContent />
    </div>
  );
};
