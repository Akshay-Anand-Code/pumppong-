import { CTAHero } from "@/sections/CTASection/components/CTAHero";
import { CTAButton } from "@/components/CTAButton";

export const CTASection = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-4 flex flex-col gap-y-4">
      <CTAHero />
      <img
        alt="frame right"
        src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/38.png"
        className="text-transparent aspect-[auto_1918_/_800] box-border max-w-full w-[195.312px] md:w-[666.666px]"
      />
      <CTAButton
        href="/PINGPONG Whitepaper v0.1.3.pdf"
        imageAlt="frame right"
        imageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/26.png"
        imageVariant="aspect-[auto_1918_/_800] w-[184.961px] mt-5 md:w-[631.333px]"
      />
    </div>
  );
};
