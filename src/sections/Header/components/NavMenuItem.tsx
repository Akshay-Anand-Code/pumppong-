export type NavMenuItemProps = {
  href: string;
  title: string;
  description: string;
  variant: string;
  descriptionVariant: string;
};

export const NavMenuItem = (props: NavMenuItemProps) => {
  return (
    <a
      href={props.href}
      className={`relative box-border caret-transparent block h-[80px] scroll-smooth border-neutral-700 pt-2 px-4 rounded-t-lg border-solid -bottom-px ${props.variant}`}
    >
      <h6 className="text-lg font-semibold box-border caret-transparent leading-[22px] scroll-smooth">
        {props.title}
      </h6>
      <span
        className={`text-sm font-semibold box-border caret-transparent leading-5 scroll-smooth text-ellipsis text-nowrap overflow-hidden px-2 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr ${props.descriptionVariant}`}
      >
        {props.description}
      </span>
    </a>
  );
};
