import { MediaContent } from "@/components/MediaContent";

export const ContentSection1 = () => {
  return (
    <div className="relative box-border caret-transparent gap-x-[43.9367px] gap-y-[43.9367px] pl-[27.3439px] md:pl-[93.3338px]">
      <MediaContent
        titleImageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/15.png"
        videoWebmSrc="/supply_side.mp4"
        videoMp4Src="/supply_side.mp4"
        rightImages={[
          {
            src: "https://c.animaapp.com/mgrqliq9Q0L43l/assets/25.png",
            className:
              "text-transparent aspect-[auto_1918_/_800] box-border h-[61.3283px] max-w-full w-[187.305px] md:h-[209.334px] md:w-[639.333px]",
            href: "https://app.pingpong.build/mining/dashboard",
          },
          {
            src: "https://c.animaapp.com/mgrqliq9Q0L43l/assets/4.png",
            className:
              "text-transparent aspect-[auto_1718_/_400] box-border h-[21.4845px] max-w-full w-[155.469px] md:h-[73.3338px] md:w-[530.666px]",
            href: "https://app.pingpong.build/mining/dashboard",
          },
          {
            src: "https://c.animaapp.com/mgrqliq9Q0L43l/assets/27.png",
            className:
              "text-transparent aspect-[auto_1290_/_465] box-border h-[61.3283px] max-w-full w-[187.305px] mt-[6.83588px] md:h-[209.334px] md:w-[639.333px] md:mt-[23.3331px]",
            href: "https://app.pingpong.build/trading",
          },
          {
            src: "https://c.animaapp.com/mgrqliq9Q0L43l/assets/13.png",
            className:
              "text-transparent aspect-[auto_1290_/_465] box-border h-[27.7342px] max-w-full w-[154.883px] md:h-[94.6662px] md:w-[528.667px]",
            href: "https://app.pingpong.build/trading",
          },
        ]}
      />
    </div>
  );
};
