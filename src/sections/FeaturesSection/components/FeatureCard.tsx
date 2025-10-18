export type FeatureCardProps = {
  iconSrc: string;
  imageSrc: string;
  imageVariant: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <div className="relative box-border caret-transparent h-[117.188px] w-[78.1249px] border border-neutral-700 overflow-hidden border-solid md:h-[400px] md:w-[266.666px] md:border-[3px]">
      <div className="relative box-border caret-transparent h-[115.82px] w-[76.758px] -left-px -top-px md:h-[395.333px] md:w-[262.001px]">
        <img
          alt="button"
          src={props.iconSrc}
          className="relative text-transparent aspect-[auto_800_/_1200] box-border h-[115.82px] max-w-full w-[76.758px] z-[2] md:h-[395.333px] md:w-[262.001px]"
        />
      </div>
      <img
        alt="button"
        src={props.imageSrc}
        className={`absolute text-transparent box-border max-w-full translate-x-[-50.0%] w-[60.5467px] z-[99] left-2/4 top-[96.6799px] md:w-[206.666px] md:top-[330.001px] ${props.imageVariant}`}
      />
    </div>
  );
};
