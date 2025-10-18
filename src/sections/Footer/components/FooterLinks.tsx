export const FooterLinks = () => {
  return (
    <div className="font-bold box-border caret-transparent gap-x-1 flex flex-col gap-y-1 scroll-smooth">
      <a
        href="https://docs.pingpong.build/multi-mining-app/run-pingpong-app"
        className="text-sm font-semibold items-center box-border caret-transparent gap-x-1 flex leading-4 min-h-0 min-w-0 gap-y-1 scroll-smooth border border-orange-100 px-2 py-1.5 border-solid md:min-h-[auto] md:min-w-[auto] hover:border-neutral-700"
      >
        Product Guide
      </a>
      <a
        href="https://docs.pingpong.build/"
        className="text-sm font-semibold items-center box-border caret-transparent gap-x-1 flex leading-4 min-h-0 min-w-0 gap-y-1 scroll-smooth border border-orange-100 px-2 py-1.5 border-solid md:min-h-[auto] md:min-w-[auto] hover:border-neutral-700"
      >
        Docs
      </a>
      <a
        href="https://discord.gg/TN7nFkWBQH"
        className="text-sm font-semibold items-center box-border caret-transparent gap-x-1 flex leading-4 min-h-0 min-w-0 gap-y-1 scroll-smooth border border-orange-100 px-2 py-1.5 border-solid md:min-h-[auto] md:min-w-[auto] hover:border-neutral-700"
      >
        Help Center
      </a>
    </div>
  );
};
