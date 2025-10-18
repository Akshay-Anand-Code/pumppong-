import { ProfileSidebar } from "@/sections/ProfileMainContent/components/ProfileSidebar";
import { ProfileContentArea } from "@/sections/ProfileMainContent/components/ProfileContentArea";

export const ProfileMainContent = () => {
  return (
    <div className="flex h-[calc(100vh-100px)]">
      <ProfileSidebar />
      <ProfileContentArea />
    </div>
  );
};
