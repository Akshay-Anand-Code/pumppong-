import { MiningSidebarNav } from "@/sections/MiningMainContent/components/MiningSidebar/components/MiningSidebarNav";
import { MiningSidebarFooter } from "@/sections/MiningMainContent/components/MiningSidebar/components/MiningSidebarFooter";

export const MiningSidebar = () => {
  return (
    <div className="w-64 bg-orange-100 border-r border-neutral-700 flex flex-col">
      <MiningSidebarNav />
      <MiningSidebarFooter />
    </div>
  );
};
