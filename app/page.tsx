import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatIDoSection from "@/components/WhatIDoSection";
import WorkSection from "@/components/WorkSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="home-page overflow-x-clip">
      <Navbar variant="home" />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <WhatIDoSection />
        <WorkSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
