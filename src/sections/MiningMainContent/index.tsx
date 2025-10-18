import { MiningSidebar } from "@/sections/MiningMainContent/components/MiningSidebar";
import { MiningContentArea } from "@/sections/MiningMainContent/components/MiningContentArea";

export const MiningMainContent = () => {
  return (
    <div className="flex h-[calc(100vh-100px)]">
      <MiningSidebar />
      <MiningContentArea />
    </div>
  );
};
