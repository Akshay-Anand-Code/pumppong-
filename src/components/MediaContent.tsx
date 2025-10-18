export type MediaContentProps = {
  titleImageSrc: string;
  videoWebmSrc: string;
  videoMp4Src: string;
  rightImages: Array<{
    src: string;
    className: string;
    href?: string;
  }>;
  containerVariant?: string;
  leftContainerPadding?: string;
};

export const MediaContent = (props: MediaContentProps) => {
  return (
    <div
      className={`box-border caret-transparent gap-x-[23.4375px] flex h-[222.266px] gap-y-[23.4375px] md:gap-x-20 md:h-[758.666px] md:gap-y-20 ${props.containerVariant || ""}`}
    >
      <div
        className={`box-border caret-transparent ${props.leftContainerPadding || ""}`}
      >
        <img
          alt="frame title"
          src={props.titleImageSrc}
          className="text-transparent aspect-[auto_1092_/_256] box-border max-w-full w-[118.555px] md:w-[404.667px]"
        />
        <video
          loop
          autoPlay
          muted
          playsInline
          className="box-border caret-transparent max-w-full w-[134.766px] md:w-[460px]"
        >
          <source
            src={props.videoWebmSrc}
            type="video/mp4"
            className="box-border caret-transparent leading-[normal] font-times_new_roman"
          />
          <source
            src={props.videoMp4Src}
            type="video/mp4"
            className="box-border caret-transparent leading-[normal] font-times_new_roman"
          />
        </video>
      </div>
      <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow">
        {props.rightImages.map((image, index) => {
          if (image.href) {
            return (
              <a
                key={index}
                href={image.href}
                className="box-border caret-transparent block"
              >
                <img
                  alt="frame right"
                  src={image.src}
                  className={image.className}
                />
              </a>
            );
          }
          return (
            <img
              key={index}
              alt="frame right"
              src={image.src}
              className={image.className}
            />
          );
        })}
      </div>
    </div>
  );
};
