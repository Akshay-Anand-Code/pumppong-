import React from 'react';
import { Navbar } from "@/sections/Header/components/Navbar";
import { MainContent } from "@/sections/MainContent";

export const TradingPage = () => {
  return (
    <div className="min-h-screen bg-amber-100">
      <Navbar />
      <MainContent />
    </div>
  );
};
