import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/HeroSection";
import { TradingPage } from "@/pages/TradingPage";
import { MiningPage } from "@/pages/MiningPage";
import { CampaignPage } from "@/pages/CampaignPage";
import { ProfilePage } from "@/pages/ProfilePage";

export const App = () => {
  return (
    <Router>
      <body className="text-black text-base not-italic normal-nums font-normal accent-auto bg-amber-100 box-border caret-transparent block tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-loveyalikeasister_c36965">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <HeroSection />
              <div className="absolute box-border caret-transparent block"></div>
            </>
          } />
              <Route path="/trading" element={<TradingPage />} />
              <Route path="/mining" element={<MiningPage />} />
              <Route path="/campaign" element={<CampaignPage />} />
              <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </body>
    </Router>
  );
};
