import { FooterLogo } from "@/sections/Footer/components/FooterLogo";
import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterContent = () => {
  return (
    <div className="absolute box-border caret-transparent flex h-full w-full pl-[22.6564px] pr-[29.2969px] pt-[97.6564px] left-0 top-0 md:pl-[77.3338px] md:pr-[100px] md:pt-[333.334px]">
      <FooterLogo />
      <div className="relative box-border caret-transparent gap-x-[3.90637px] flex grow justify-between min-w-[183.008px] gap-y-[3.90637px] ml-auto pl-[19.5311px] font-montserrat_0972ad md:gap-x-[13.3338px] md:min-w-[624.667px] md:gap-y-[13.3338px] md:pl-[66.6662px]">
        <FooterColumn
          title="PRODUCTS"
          contentVariant="gap-x-[1.56263px] gap-y-[1.56263px]"
          items={[
            {
              text: "Multi-Mining App",
              className:
                "text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Compute Resource Exchange",
              className:
                "text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "DePIN All-in-one SDK (SOON)",
              className:
                "text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Product FAQ",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Product Key Metrics",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Product Development Kanban",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-[54.6874px] md:text-xs md:w-[186.666px]",
            },
            {
              text: "Nostalgic Game Collection (4 fun only)",
              className:
                "text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-[52.7344px] mt-[6.25012px] md:text-xs md:w-[180px] md:mt-[21.3338px]",
            },
            {
              text: "PINGPONG Gold Miner",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
          ]}
        />
        <FooterColumn
          title="COMMUNITY"
          contentVariant="gap-x-[4.6875px] gap-y-[4.6875px] w-[47.6561px]"
          items={[
            {
              text: "Forum",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Mining Integration Wishlist",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Discord",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Medium",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "X",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
          ]}
        />
        <FooterColumn
          title="Tokenomics"
          contentVariant="gap-x-[1.56263px] gap-y-[1.56263px] w-[39.8438px] md:gap-x-[5.33376px] md:gap-y-[5.33376px] md:w-[136px]"
          items={[
            {
              text: "Tokenomics Draft 1",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
          ]}
        />
        <FooterColumn
          title="ABOUT"
          contentVariant="gap-x-[4.6875px] gap-y-[4.6875px]"
          items={[
            {
              text: "Documents",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Whitepaper",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "About Us",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Help Center",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Terms of Use",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
            {
              text: "Privacy Policy",
              className:
                "text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs",
            },
          ]}
        />
      </div>
    </div>
  );
};
