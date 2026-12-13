import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import AmbientBackground from "@/components/AmbientBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import HobbiesSection from "@/components/HobbiesSection";
import PhotoCarousel from "@/components/PhotoCarousel";
import ContactSection from "@/components/ContactSection";
import CustomContextMenu from "@/components/CustomContextMenu";
import CustomCursor from "@/components/CustomCursor";

const App = () => {
  const [isPlayingGlimmerdeep, setIsPlayingGlimmerdeep] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.('.glass-panel, .glass-panel-strong');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative text-slate-800 overflow-x-clip">
        <AmbientBackground />
        <CustomCursor />
        <Navbar />
        <CustomContextMenu
          onPlayGlimmerdeep={() => setIsPlayingGlimmerdeep(true)}
        />
        <main>
          <HeroSection
            isPlayingGlimmerdeep={isPlayingGlimmerdeep}
            onExitGlimmerdeep={() => setIsPlayingGlimmerdeep(false)}
          />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <HobbiesSection />
          <PhotoCarousel />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
