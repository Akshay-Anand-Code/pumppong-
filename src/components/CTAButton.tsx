export type CTAButtonProps = {
  href: string;
  imageAlt: string;
  imageSrc: string;
  imageVariant: string;
  linkVariant?: string;
};

export const CTAButton = (props: CTAButtonProps) => {
  return (
    <a
      href={props.href}
      className={`box-border caret-transparent block ${props.linkVariant || ""}`}
    >
      <img
        alt={props.imageAlt}
        src={props.imageSrc}
        className={`text-transparent box-border max-w-full ${props.imageVariant}`}
      />
    </a>
  );
};
