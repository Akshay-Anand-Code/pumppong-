export const FooterLogo = () => {
  return (
    <div className="relative box-border caret-transparent h-fit">
      {/* Your pump_pong logo to cover PINGPONG logo */}
      <img
        src="/pump_pong.png"
        alt="Pump Pong Logo"
        className="max-w-full h-auto max-h-[80px] object-contain"
      />
      <div className="absolute items-center box-border caret-transparent gap-x-[9.76575px] flex h-[15.6251px] justify-center gap-y-[9.76575px] w-full pr-[1.953px] left-0 bottom-[5.85938px] md:gap-x-[33.3338px] md:h-[53.3338px] md:gap-y-[33.3338px] md:pr-[6.66624px] md:bottom-5">
        <div className="relative box-border caret-transparent">
          <img
            alt="nav icon"
            src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/31.png"
            className="text-transparent aspect-[auto_160_/_160] box-border h-[15.6251px] max-w-full w-[15.6251px] md:h-[53.3338px] md:w-[53.3338px]"
          />
        </div>
        <div className="relative box-border caret-transparent">
          <img
            alt="nav icon"
            src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/18.png"
            className="text-transparent aspect-[auto_160_/_160] box-border h-[15.6251px] max-w-full w-[15.6251px] md:h-[53.3338px] md:w-[53.3338px]"
          />
        </div>
        <div className="relative box-border caret-transparent">
          <img
            alt="nav icon"
            src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/8.png"
            className="text-transparent aspect-[auto_160_/_160] box-border h-[15.6251px] max-w-full w-[15.6251px] md:h-[53.3338px] md:w-[53.3338px]"
          />
        </div>
      </div>
    </div>
  );
};
