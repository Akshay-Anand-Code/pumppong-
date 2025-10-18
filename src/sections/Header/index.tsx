import { Logo } from "@/sections/Header/components/Logo";
import { NavIcons } from "@/sections/Header/components/NavIcons";
import { CTAButton } from "@/components/CTAButton";

export const Header = () => {
  return (
    <div className="fixed items-center box-border caret-transparent flex h-[15.6251px] w-full z-[99999] px-[9.375px] left-0 top-0 md:h-[53.3338px] md:px-8">
      <Logo />
      <NavIcons />
      <CTAButton
        href="/trading"
        imageAlt="launch"
        imageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/11.png"
        imageVariant="aspect-[auto_480_/_216] h-[14.0625px] md:h-12"
        linkVariant="relative h-[14.0625px] ml-[4.88287px] md:h-12 md:ml-[16.6669px]"
      />
    </div>
  );
};
