import { MediaContent } from "@/components/MediaContent";

export const ContentSection2 = () => {
  return (
    <div className="box-border caret-transparent gap-x-[43.9367px] gap-y-[43.9367px] pl-[27.3439px] pt-[6.83588px] md:pl-[93.3338px] md:pt-[23.3331px]">
      <MediaContent
        titleImageSrc="https://c.animaapp.com/mgrqliq9Q0L43l/assets/24.png"
        videoWebmSrc="/product_side.mp4"
        videoMp4Src="/product_side.mp4"
        rightImages={[
          {
            src: "https://c.animaapp.com/mgrqliq9Q0L43l/assets/28.png",
            className:
              "text-transparent aspect-[auto_1918_/_800] box-border max-w-full w-[1918px]",
          },
          {
            src: "https://c.animaapp.com/mgrqliq9Q0L43l/assets/22.png",
            className:
              "text-transparent aspect-[auto_1918_/_800] box-border h-[74.6093px] max-w-full w-[135.938px] mt-[7.61737px] md:h-[254.666px] md:w-[464px] md:mt-[26.0006px]",
          },
        ]}
        leftContainerPadding="pt-[19.5311px] md:pt-[66.6662px]"
      />
    </div>
  );
};
