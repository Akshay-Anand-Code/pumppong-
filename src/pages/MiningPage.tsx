import React from 'react';
import { Navbar } from "@/sections/Header/components/Navbar";
import { MiningMainContent } from "@/sections/MiningMainContent";

export const MiningPage = () => {
  return (
    <div className="min-h-screen bg-amber-100">
      <Navbar />
      <MiningMainContent />
    </div>
  );
};
