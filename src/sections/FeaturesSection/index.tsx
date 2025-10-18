import { FeatureCard } from "@/sections/FeaturesSection/components/FeatureCard";

export const FeaturesSection = () => {
  return (
    <div className="items-start box-border caret-transparent flex-col justify-start min-h-[1000px] pt-[29.2969px] md:pt-[100px]">
      <img
        alt="button"
        src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/17.png"
        className="text-transparent aspect-[auto_1439_/_239] box-border max-w-full w-[141.016px] ml-[29.2969px] md:w-[481.334px] md:ml-[100px]"
      />
      <div className="box-border caret-transparent gap-x-[23.4375px] flex gap-y-[23.4375px] w-[281.25px] mt-[17.5781px] mx-auto md:gap-x-20 md:gap-y-20 md:w-[960px] md:mt-[60px]">
        <FeatureCard
          iconSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/41.png"
          imageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/37.png"
          imageVariant="aspect-[auto_620_/_550]"
        />
        <FeatureCard
          iconSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/39.png"
          imageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/10.png"
          imageVariant="aspect-[auto_620_/_490]"
        />
        <FeatureCard
          iconSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/35.png"
          imageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/12.png"
          imageVariant="aspect-[auto_620_/_610]"
        />
      </div>
    </div>
  );
};
