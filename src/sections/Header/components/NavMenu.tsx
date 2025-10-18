import { NavMenuItem } from "@/sections/Header/components/NavMenuItem";

export const NavMenu = () => {
  return (
    <div className="items-end box-border caret-transparent gap-x-2 flex h-[100px] gap-y-2 scroll-smooth">
      <NavMenuItem
        href="/trading"
        title="Trading"
        description="Compute Resource Exchange"
        variant="bg-orange-100 border-t-2 border-x-2"
        descriptionVariant="bg-amber-300"
      />
      <NavMenuItem
        href="/mining"
        title="Mining"
        description="Multi-Mining App"
        variant="bg-orange-100 border-t-2 border-x-2"
        descriptionVariant="bg-amber-300"
      />
      <NavMenuItem
        href="/campaign"
        title="Campaign"
        description="Earn Rewards"
        variant="bg-orange-100 border-t-2 border-x-2"
        descriptionVariant="bg-amber-300"
      />
      <NavMenuItem
        href="/profile"
        title="Profile"
        description="Asset Dashboard"
        variant="bg-orange-100 border-t-2 border-x-2"
        descriptionVariant="bg-amber-300"
      />
    </div>
  );
};
