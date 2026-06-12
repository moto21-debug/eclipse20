import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

// Global Visual Components
import FloatingParticles from "./components/FloatingParticles";
import CursorGlow from "./components/CursorGlow";
import PuppyCompanion from "./components/PuppyCompanion";

// Loading & Authentication
import LoadingScreen from "./components/LoadingScreen";
import PasswordGate from "./components/PasswordGate";

// Storybook Chapters
import HeroSection from "./components/HeroSection";
import PhotoGallery from "./components/PhotoGallery";
import SurpriseLetter from "./components/SurpriseLetter";
import ThingsAmazing from "./components/ThingsAmazing";
import WomanCelebrating from "./components/WomanCelebrating";
import SportsShowcase from "./components/SportsShowcase";
import QuoteSection from "./components/QuoteSection";
import TamilKavithai from "./components/TamilKavithai";
import VideoSection from "./components/VideoSection";
import MagicSurprise from "./components/MagicSurprise";
import FinalSection from "./components/FinalSection";
import OneLastMessage from "./components/OneLastMessage";

export const App = () => {
  const [step, setStep] = useState("loading"); // loading -> password -> story
  const [activeSection, setActiveSection] = useState("hero");

  // Framer Motion Scroll Progress Indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Intersection Observer to track active section for the Puppy mascot wags
  useEffect(() => {
    if (step !== "story") return;

    const sections = [
      "hero",
      "gallery",
      "letter",
      "amazing",
      "empowerment",
      "sports",
      "quote",
      "tamil-poem",
      "video",
      "magic",
      "final",
      "last-message"
    ];

    const observers = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Map HTML section IDs to state names for Puppy speech bubble matching
              let key = id;
              if (id === "tamil-poem") key = "tamil";
              if (id === "last-message") key = "final";
              setActiveSection(key);
            }
          });
        },
        {
          rootMargin: "-40% 0px -40% 0px", // Trigger when section occupies the center 20% of screen
        }
      );

      observer.observe(el);
      observers.push({ observer, el });
    });

    return () => {
      observers.forEach(({ observer, el }) => {
        if (el) observer.unobserve(el);
      });
    };
  }, [step]);

  return (
    <div className="min-h-screen relative font-sans antialiased text-slate-800 bg-[#FFF4D6]">
      {/* Custom Mouse Cursor aura */}
      <CursorGlow />

      {/* Main Orchestration */}
      <AnimatePresence mode="wait">
        {step === "loading" && (
          <LoadingScreen key="loading" onComplete={() => setStep("password")} />
        )}

        {step === "password" && (
          <PasswordGate key="password" onAccessGranted={() => setStep("story")} />
        )}

        {step === "story" && (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Scroll progress bar pinned to top */}
            <motion.div
              style={{ scaleX }}
              className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-themePink via-themeRose to-themeGold origin-left z-50 shadow-sm"
            />

            {/* Global interactive elements */}
            <FloatingParticles />
            <PuppyCompanion activeSection={activeSection} />

            {/* Interactive Storybook Chapters */}
            <HeroSection />
            <PhotoGallery />
            <SurpriseLetter />
            <ThingsAmazing />
            <WomanCelebrating />
            <SportsShowcase />
            <QuoteSection />
            <TamilKavithai />
            <VideoSection />
            <MagicSurprise />
            <FinalSection />
            <OneLastMessage />

            {/* Page Footer */}
            <footer className="bg-slate-950 py-10 px-6 border-t border-slate-900 text-center text-xs text-slate-500 font-sans tracking-widest uppercase">
              <p>Designed Specially For Shanmathi • Happy Birthday 🌸</p>
              <p className="mt-2 text-[10px] text-slate-600">Made with care & love</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
