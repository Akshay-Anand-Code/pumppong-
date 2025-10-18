import { Logo } from "@/components/Logo";
import { NavMenu } from "@/sections/Header/components/NavMenu";
import { NotificationIcon } from "@/components/NotificationIcon";
import { ConnectButton } from "@/components/ConnectButton";

export const Navbar = () => {
  return (
    <div className="items-center bg-amber-100 box-border caret-transparent flex h-[100px] justify-between scroll-smooth w-full border-neutral-700 px-6 border-b-2 border-solid">
      <div className="items-center box-border caret-transparent gap-x-6 flex grow gap-y-6 scroll-smooth">
        <Logo />
        <NavMenu />
      </div>
      <NotificationIcon />
      <ConnectButton />
    </div>
  );
};
