import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export const MagicSurprise = () => {
  const [hasTapped, setHasTapped] = useState(false);
  const [fallingItems, setFallingItems] = useState([]);

  const triggerSurprise = () => {
    setHasTapped(true);

    // 1. Trigger Canvas Confetti Explosion
    // Left burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.2, y: 0.6 },
      colors: ["#FFD6E8", "#FFE5EC", "#E8D5FF", "#F4C95D"],
    });

    // Right burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.8, y: 0.6 },
      colors: ["#FFD6E8", "#FFE5EC", "#E8D5FF", "#F4C95D"],
    });

    // Center rocket sparkle burst
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors: ["#FFD6E8", "#F4C95D", "#FFFFFF"],
      });
    }, 300);

    // 2. Generate custom falling particles (Hearts, Flowers, Puppies)
    const items = ["❤️", "🌸", "✨", "🐶", "🌹", "💛", "🦋"];
    const newParticles = Array.from({ length: 45 }).map((_, i) => {
      const symbol = items[i % items.length];
      const startX = Math.random() * 100; // random horizontal percentage
      const duration = 2.5 + Math.random() * 2.5; // fall speed
      const size = 20 + Math.random() * 20; // scale
      const delay = Math.random() * 0.5; // staggered start
      
      return {
        id: Date.now() + i,
        symbol,
        startX,
        duration,
        size,
        delay,
      };
    });

    setFallingItems(newParticles);

    // Clear falling items after they finish animating to keep DOM lightweight
    setTimeout(() => {
      setFallingItems([]);
    }, 6000);
  };

  return (
    <section
      id="magic"
      className="min-h-screen bg-gradient-to-b from-[#FFE5EC]/20 via-white to-slate-900/10 py-24 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none"
    >
      {/* Falling particles overlay (spawns on click) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {fallingItems.map((item) => (
          <motion.div
            key={item.id}
            style={{
              position: "absolute",
              left: `${item.startX}%`,
              top: "-5%",
              fontSize: `${item.size}px`,
            }}
            initial={{ y: -50, opacity: 0, rotate: 0 }}
            animate={{
              y: "110vh",
              opacity: [0, 1, 1, 0],
              rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
              x: [0, Math.random() * 40 - 20, Math.random() * 40 - 20, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              ease: "linear",
            }}
          >
            {item.symbol}
          </motion.div>
        ))}
      </div>

      <div className="max-w-xl w-full text-center space-y-12 z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-800 tracking-tight">
            A Touch of Magic ✨
          </h2>
          <p className="text-sm md:text-base font-sans text-slate-500">
            You've unlocked the magic gate. Tap the giant surprise button below.
          </p>
          <div className="h-1 w-20 bg-themeGold mx-auto rounded-full mt-2" />
        </div>

        {/* Center Interactive Button */}
        <div className="flex flex-col items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={triggerSurprise}
            disabled={hasTapped}
            className={`px-8 py-6 rounded-[32px] text-lg md:text-2xl font-bold font-sans flex items-center gap-3.5 shadow-2xl border-4 border-white transition-all duration-300 ${
              hasTapped
                ? "bg-slate-100 border-slate-200 text-slate-400 cursor-default"
                : "bg-gradient-to-r from-themePink via-themeRose to-themeGold hover:shadow-themeGold/30 text-slate-800 cursor-pointer"
            }`}
          >
            <Gift size={hasTapped ? 24 : 32} className={hasTapped ? "" : "animate-bounce"} />
            <span>{hasTapped ? "Surprise Unlocked!" : "🎁 Tap For A Surprise"}</span>
          </motion.button>
        </div>

        {/* Surprise Message Reveal */}
        <AnimatePresence>
          {hasTapped && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.4 }}
              className="glass-card rounded-[36px] p-8 md:p-12 shadow-2xl border border-white/80 relative"
            >
              {/* Floating stars */}
              <div className="absolute top-4 left-6 text-2xl animate-ping">❤️</div>
              <div className="absolute bottom-4 right-6 text-2.5xl animate-pulse">✨</div>

              <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-[#c93f7e] leading-snug">
                You deserve every happiness in the world ❤️
              </h2>
              
              <p className="text-sm font-sans text-slate-500 mt-4 leading-relaxed max-w-md mx-auto">
                  May your days be filled with warm retriever puppy wags, sunny running races, brave victories, and endless creative success!
                </p>

              <div className="flex items-center justify-center gap-2 mt-6">
                <div className="w-2 h-2 rounded-full bg-themeGold animate-ping" />
                <span className="text-xs text-slate-400 font-sans tracking-widest uppercase">
                  Happy Birthday Sunshine
                </span>
                <div className="w-2 h-2 rounded-full bg-themeGold animate-ping" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MagicSurprise;
