export type FooterColumnProps = {
  title: string;
  items: Array<{
    text: string;
    className: string;
  }>;
  contentVariant: string;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div className="box-border caret-transparent w-fit">
      <div className="text-orange-100 text-[5.46863px] font-bold box-border caret-transparent leading-[7.81238px] md:text-[18.6662px] md:leading-[26.6662px]">
        {props.title}
      </div>
      <div
        className={`box-border caret-transparent flex flex-col mt-[7.03125px] md:mt-6 ${props.contentVariant}`}
      >
        {props.items.map((item, index) => (
          <div key={index} className={item.className}>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
};
