import { VideoBackground } from "@/sections/HeroSection/components/VideoBackground";

export const HeroSection = () => {
  return (
    <div className="bg-orange-100 box-border caret-transparent overflow-x-hidden overflow-y-auto w-screen font-gobold_8686ad">
      {/* Hero Section with Logo Overlay */}
      <div className="relative">
        <div className="box-border caret-transparent">
          <VideoBackground />
        </div>
        
        {/* Logo Overlay */}
        <div className="absolute inset-0 flex justify-center items-center pt-8 pb-8 z-10">
          <img
            src="/pump_pong.png"
            alt="Pump Pong"
            className="max-w-full h-auto max-h-[400px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>
      <div className="relative box-border caret-transparent gap-x-[43.9367px] gap-y-[43.9367px] pl-[27.3439px] md:pl-[93.3338px]">
        <div className="relative box-border caret-transparent gap-x-[23.4375px] flex h-[222.266px] gap-y-[23.4375px] z-[2] pt-[24.8048px] md:gap-x-20 md:h-[758.666px] md:gap-y-20 md:pt-[84.6669px]">
          <div className="box-border caret-transparent">
            <img
              alt="frame title"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/15.png"
              className="text-transparent aspect-[auto_1092_/_256] box-border max-w-full w-[118.555px] md:w-[404.667px]"
            />
            <video
              loop
              autoPlay
              muted
              playsInline
              className="box-border caret-transparent max-w-full w-[134.766px] md:w-[460px] h-auto"
              style={{ minHeight: '100px' }}
            >
              <source
                src="/supply_side.mp4"
                type="video/mp4"
                className="box-border caret-transparent leading-[normal] font-times_new_roman"
              />
              <source
                src="/supply_side.mp4"
                type="video/mp4"
                className="box-border caret-transparent leading-[normal] font-times_new_roman"
              />
            </video>
          </div>
          <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow">
            <a
              href="https://app.pingpong.build/mining/dashboard"
              className="box-border caret-transparent block"
            >
              <img
                alt="frame right"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/25.png"
                className="text-transparent aspect-[auto_1918_/_800] box-border h-[61.3283px] max-w-full w-[187.305px] md:h-[209.334px] md:w-[639.333px]"
              />
            </a>
            <a
              href="https://app.pingpong.build/mining/dashboard"
              className="box-border caret-transparent block"
            >
              <img
                alt="frame right"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/4.png"
                className="text-transparent aspect-[auto_1718_/_400] box-border h-[21.4845px] max-w-full w-[155.469px] md:h-[73.3338px] md:w-[530.666px]"
              />
            </a>
            <a
              href="https://app.pingpong.build/trading"
              className="box-border caret-transparent block"
            >
              <img
                alt="frame right"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/27.png"
                className="text-transparent aspect-[auto_1290_/_465] box-border h-[61.3283px] max-w-full w-[187.305px] mt-[6.83588px] md:h-[209.334px] md:w-[639.333px] md:mt-[23.3331px]"
              />
            </a>
            <a
              href="https://app.pingpong.build/trading"
              className="box-border caret-transparent block"
            >
              <img
                alt="frame right"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/13.png"
                className="text-transparent aspect-[auto_1290_/_465] box-border h-[27.7342px] max-w-full w-[154.883px] md:h-[94.6662px] md:w-[528.667px]"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-[43.9367px] gap-y-[43.9367px] pl-[27.3439px] pt-[6.83588px] md:pl-[93.3338px] md:pt-[23.3331px]">
        <div className="box-border caret-transparent gap-x-[23.4375px] flex h-[222.266px] gap-y-[23.4375px] md:gap-x-20 md:h-[758.666px] md:gap-y-20">
          <div className="box-border caret-transparent pt-[19.5311px] md:pt-[66.6662px]">
            <img
              alt="frame title"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/24.png"
              className="text-transparent aspect-[auto_1092_/_256] box-border max-w-full w-[118.555px] md:w-[404.667px]"
            />
            <video
              loop
              autoPlay
              muted
              playsInline
              className="box-border caret-transparent max-w-full w-[134.766px] md:w-[460px] h-auto"
              style={{ minHeight: '100px' }}
            >
              <source
                src="/product_side.mp4"
                type="video/mp4"
                className="box-border caret-transparent leading-[normal] font-times_new_roman"
              />
              <source
                src="/product_side.mp4"
                type="video/mp4"
                className="box-border caret-transparent leading-[normal] font-times_new_roman"
              />
            </video>
          </div>
          <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow">
            <img
              alt="frame right"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/28.png"
              className="text-transparent aspect-[auto_1918_/_800] box-border max-w-full w-[1918px]"
            />
            <img
              alt="frame right"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/22.png"
              className="text-transparent aspect-[auto_1918_/_800] box-border h-[74.6093px] max-w-full w-[135.938px] mt-[7.61737px] md:h-[254.666px] md:w-[464px] md:mt-[26.0006px]"
            />
          </div>
        </div>
      </div>
      <div className="items-center box-border caret-transparent gap-x-4 flex flex-col gap-y-4">
        <div className="relative items-center box-border caret-transparent flex flex-col h-[78.1249px] justify-center w-screen md:h-[266.666px]">
          <img
            alt="frame right"
            src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/32.png"
            className="absolute text-transparent aspect-[auto_1918_/_800] box-border h-[78.1249px] max-w-full w-full z-0 md:h-[266.666px]"
          />
          <div className="box-border caret-transparent w-[195.312px] md:w-[666.666px]">
            <img
              alt="frame right"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/29.png"
              className="relative text-transparent aspect-[auto_1918_/_800] box-border h-[25.7812px] max-w-full w-[87.6953px] md:h-[88px] md:w-[299.333px]"
            />
            <img
              alt="frame right"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/20.png"
              className="relative text-transparent aspect-[auto_1918_/_800] box-border max-w-full w-[182.031px] mt-7 md:w-[621.334px]"
            />
          </div>
        </div>
        
        {/* Our Solution Diagram */}
        <div className="flex justify-center items-center my-8">
          <img
            alt="Our Solution Diagram"
            src="/solution.JPG"
            className="max-w-full h-auto max-h-[500px] object-contain"
          />
        </div>
        
        
        
        <a
          href="/PINGPONG Whitepaper v0.1.3.pdf"
          className="box-border caret-transparent block"
        >
          <img
            alt="frame right"
            src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/26.png"
            className="text-transparent aspect-[auto_1918_/_800] box-border max-w-full w-[184.961px] mt-5 md:w-[631.333px]"
          />
        </a>
      </div>
      <div className="items-start box-border caret-transparent flex-col justify-start min-h-[1000px] pt-[29.2969px] md:pt-[100px]">
        <img
          alt="button"
          src="/why.JPG"
          className="text-transparent aspect-[auto_1439_/_239] box-border max-w-full w-[141.016px] ml-[29.2969px] md:w-[481.334px] md:ml-[100px]"
        />
        <div className="box-border caret-transparent gap-x-[23.4375px] flex gap-y-[23.4375px] w-[281.25px] mt-[17.5781px] mx-auto md:gap-x-20 md:gap-y-20 md:w-[960px] md:mt-[60px]">
          <div className="relative box-border caret-transparent h-[117.188px] w-[78.1249px] border border-neutral-700 overflow-hidden border-solid md:h-[400px] md:w-[266.666px] md:border-[3px]">
            <div className="relative box-border caret-transparent h-[115.82px] w-[76.758px] -left-px -top-px md:h-[395.333px] md:w-[262.001px]">
              <img
                alt="button"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/41.png"
                className="relative text-transparent aspect-[auto_800_/_1200] box-border h-[115.82px] max-w-full w-[76.758px] z-[2] md:h-[395.333px] md:w-[262.001px]"
              />
            </div>
            <img
              alt="button"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/37.png"
              className="absolute text-transparent aspect-[auto_620_/_550] box-border max-w-full translate-x-[-50.0%] w-[60.5467px] z-[99] left-2/4 top-[96.6799px] md:w-[206.666px] md:top-[330.001px]"
            />
          </div>
          <div className="relative box-border caret-transparent h-[117.188px] w-[78.1249px] border border-neutral-700 overflow-hidden border-solid md:h-[400px] md:w-[266.666px] md:border-[3px]">
            <div className="relative box-border caret-transparent h-[115.82px] w-[76.758px] -left-px -top-px md:h-[395.333px] md:w-[262.001px]">
              <img
                alt="button"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/39.png"
                className="relative text-transparent aspect-[auto_800_/_1200] box-border h-[115.82px] max-w-full w-[76.758px] z-[2] md:h-[395.333px] md:w-[262.001px]"
              />
            </div>
            <img
              alt="button"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/10.png"
              className="absolute text-transparent aspect-[auto_620_/_490] box-border max-w-full translate-x-[-50.0%] w-[60.5467px] z-[99] left-2/4 top-[96.6799px] md:w-[206.666px] md:top-[330.001px]"
            />
          </div>
          <div className="relative box-border caret-transparent h-[117.188px] w-[78.1249px] border border-neutral-700 overflow-hidden border-solid md:h-[400px] md:w-[266.666px] md:border-[3px]">
            <div className="relative box-border caret-transparent h-[115.82px] w-[76.758px] -left-px -top-px md:h-[395.333px] md:w-[262.001px]">
              <img
                alt="button"
                src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/35.png"
                className="relative text-transparent aspect-[auto_800_/_1200] box-border h-[115.82px] max-w-full w-[76.758px] z-[2] md:h-[395.333px] md:w-[262.001px]"
              />
            </div>
            <img
              alt="button"
              src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/12.png"
              className="absolute text-transparent aspect-[auto_620_/_610] box-border max-w-full translate-x-[-50.0%] w-[60.5467px] z-[99] left-2/4 top-[96.6799px] md:w-[206.666px] md:top-[330.001px]"
            />
          </div>
        </div>
      </div>
      
      {/* Team Background Section - Layered Scrollable Design */}
      <div className="flex flex-col items-center mt-4 p-8">
        {/* Section Title */}
        <div className="mb-8">
          <img
            src="/play.JPG"
            alt="Play Section Title"
            className="max-w-[400px] h-auto object-contain"
          />
        </div>
        
        {/* Outer Rounded Box Container with Scrollbar */}
        <div className="relative rounded-2xl max-w-4xl w-full h-[500px] border-2 border-gray-800 shadow-lg overflow-y-auto" style={{backgroundImage: 'url(/frame6_bg-min.png)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
          {/* Inner Content Box */}
          <div className="absolute inset-4 flex items-center justify-center">
            <div className="bg-amber-100 bg-opacity-95 rounded-xl w-full min-h-full p-6">
              <img
                src="/frame6_content.png"
                alt="Team Content"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="relative box-border caret-transparent">
        <img
          alt="footer bg"
          src="https://c.animaapp.com/mgrqliq9Q0L43l/assets/40.png"
          className="text-transparent aspect-[auto_3848_/_1891] box-border max-w-full w-full"
        />
        <div className="absolute box-border caret-transparent flex h-full w-full pl-[22.6564px] pr-[29.2969px] pt-[97.6564px] left-0 top-0 md:pl-[77.3338px] md:pr-[100px] md:pt-[333.334px]">
          <div className="relative box-border caret-transparent h-fit">
            
            <div className="absolute items-center box-border caret-transparent gap-x-[9.76575px] flex h-[15.6251px] justify-center gap-y-[9.76575px] w-full pr-[1.953px] left-0 bottom-[5.85938px] md:gap-x-[33.3338px] md:h-[53.3338px] md:gap-y-[33.3338px] md:pr-[6.66624px] md:bottom-5">
              <div className="relative box-border caret-transparent">
                
              </div>
              <div className="relative box-border caret-transparent">
                
              </div>
              <div className="relative box-border caret-transparent">
                
              </div>
            </div>
          </div>
          <div className="relative box-border caret-transparent gap-x-[3.90637px] flex grow justify-between min-w-[183.008px] gap-y-[3.90637px] ml-auto pl-[19.5311px] font-montserrat_0972ad md:gap-x-[13.3338px] md:min-w-[624.667px] md:gap-y-[13.3338px] md:pl-[66.6662px]">
            <div className="box-border caret-transparent w-fit">
              <div className="text-orange-100 text-[5.46863px] font-bold box-border caret-transparent leading-[7.81238px] md:text-[18.6662px] md:leading-[26.6662px]">
                PRODUCTS
              </div>
              <div className="box-border caret-transparent gap-x-[1.56263px] flex flex-col gap-y-[1.56263px] mt-[7.03125px] md:gap-x-[5.33376px] md:gap-y-[5.33376px] md:mt-6">
                <div className="text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Multi-Mining App
                </div>
                <div className="text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Compute Resource Exchange
                </div>
                <div className="text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-max md:text-xs">
                  DePIN All-in-one SDK (SOON)
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Product FAQ
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Product Key Metrics
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-[54.6874px] md:text-xs md:w-[186.666px]">
                  Product Development Kanban
                </div>
                <div className="text-orange-100 text-[3.51562px] font-extrabold box-border caret-transparent leading-[normal] w-[52.7344px] mt-[6.25012px] md:text-xs md:w-[180px] md:mt-[21.3338px]">
                  Nostalgic Game Collection (4 fun only)
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  PINGPONG Gold Miner
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent w-fit">
              <div className="text-orange-100 text-[5.46863px] font-bold box-border caret-transparent leading-[7.81238px] md:text-[18.6662px] md:leading-[26.6662px]">
                COMMUNITY
              </div>
              <div className="box-border caret-transparent gap-x-[4.6875px] flex flex-col gap-y-[4.6875px] w-[47.6561px] mt-[7.03125px] md:gap-x-4 md:gap-y-4 md:w-[162.666px] md:mt-6">
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Forum
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Mining Integration Wishlist
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Discord
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Medium
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  X
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent w-fit">
              <div className="text-orange-100 text-[5.46863px] font-bold box-border caret-transparent leading-[7.81238px] md:text-[18.6662px] md:leading-[26.6662px]">
                Tokenomics
              </div>
              <div className="box-border caret-transparent gap-x-[1.56263px] flex flex-col gap-y-[1.56263px] w-[39.8438px] mt-[7.03125px] md:gap-x-[5.33376px] md:gap-y-[5.33376px] md:w-[136px] md:mt-6">
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Tokenomics Draft 1
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent w-fit">
              <div className="text-orange-100 text-[5.46863px] font-bold box-border caret-transparent leading-[7.81238px] md:text-[18.6662px] md:leading-[26.6662px]">
                ABOUT
              </div>
              <div className="box-border caret-transparent gap-x-[4.6875px] flex flex-col gap-y-[4.6875px] mt-[7.03125px] md:gap-x-4 md:gap-y-4 md:mt-6">
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Documents
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Whitepaper
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  About Us
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Help Center
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Terms of Use
                </div>
                <div className="text-orange-100 text-[3.51562px] font-medium box-border caret-transparent leading-[normal] w-max md:text-xs">
                  Privacy Policy
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-neutral-700 box-border caret-transparent h-[13.4764px] w-full left-0 bottom-0 font-montserrat_0972ad md:h-[45.9994px]">
          <div className="absolute text-white text-[3.90637px] box-border caret-transparent leading-[4.6875px] uppercase left-[7.03125px] top-[4.29675px] md:text-[13.3338px] md:leading-4 md:left-6 md:top-[14.6662px]">
            © PUMPPONG
          </div>
          <div className="absolute text-white text-[3.90637px] box-border caret-transparent leading-[4.6875px] uppercase right-[29.2969px] top-[4.29675px] md:text-[13.3338px] md:leading-4 md:right-[100px] md:top-[14.6662px]">
            THE world&#39;s 1st omni-chain #compute resource exchange &amp;
            DePIN service aggregator
          </div>
        </div>
      </div>
    </div>
  );
};
