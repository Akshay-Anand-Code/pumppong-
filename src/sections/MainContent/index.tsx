import { Sidebar } from "@/sections/MainContent/components/Sidebar";
import { ContentArea } from "@/sections/MainContent/components/ContentArea";

export const MainContent = () => {
  return (
    <div className="flex h-[calc(100vh-100px)]">
      <Sidebar />
      <ContentArea />
    </div>
  );
};
