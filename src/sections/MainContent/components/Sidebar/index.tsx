import { SidebarNav } from "@/sections/MainContent/components/Sidebar/components/SidebarNav";
import { SidebarFooter } from "@/sections/MainContent/components/Sidebar/components/SidebarFooter";

export const Sidebar = () => {
  return (
    <div className="w-64 bg-orange-100 border-r border-neutral-700 flex flex-col">
      <SidebarNav />
      <SidebarFooter />
    </div>
  );
};
