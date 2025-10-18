import React from 'react';
import { Navbar } from "@/sections/Header/components/Navbar";
import { ProfileMainContent } from "@/sections/ProfileMainContent";

export const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-amber-100">
      <Navbar />
      <ProfileMainContent />
    </div>
  );
};
