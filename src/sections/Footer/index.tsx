import { FooterContent } from "@/sections/Footer/components/FooterContent";
import { FooterCopyright } from "@/sections/Footer/components/FooterCopyright";

export const Footer = () => {
  return (
    <div className="relative box-border caret-transparent">
      <img
        alt="footer bg"
        src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/40.png"
        className="text-transparent aspect-[auto_3848_/_1891] box-border max-w-full w-full"
      />
      {/* Overlay to cover PINGPONG logo in background */}
      <div className="absolute left-[22.6564px] top-[97.6564px] z-20 md:left-[77.3338px] md:top-[333.334px]">
        <div className="bg-orange-100 p-4 rounded-lg">
          <img
            src="/pump_pong.png"
            alt="Pump Pong Logo"
            className="max-w-full h-auto max-h-[100px] object-contain"
          />
        </div>
      </div>
      <FooterContent />
      <FooterCopyright />
    </div>
  );
};
