import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { CONFIG } from "../config";

export const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  };

  const tagContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 1.6,
      },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.7, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 10,
      },
    },
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen relative flex flex-col justify-between items-center bg-gradient-to-b from-themeRose via-[#FFF4D6]/50 to-themePink/20 px-6 py-12 text-center select-none overflow-hidden"
    >
      {/* Local decorative blobs */}
      <div className="absolute top-1/4 left-10 w-48 h-48 bg-themePink/30 rounded-full filter blur-3xl -z-10 animate-pulse-subtle" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-themeLavender/30 rounded-full filter blur-3xl -z-10" />

      {/* Spacing top */}
      <div />

      {/* Main Content Area */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl space-y-8 z-10"
      >
        {/* ✨ 20th Birthday Milestone Badge ✨ */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-1"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1], boxShadow: ["0 0 30px 6px rgba(244,201,93,0.35)", "0 0 55px 14px rgba(244,201,93,0.65)", "0 0 30px 6px rgba(244,201,93,0.35)"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center"
          >
            <span
              className="font-extrabold font-serif select-none"
              style={{
                fontSize: "clamp(4.5rem, 14vw, 8rem)",
                lineHeight: 1,
                background: "linear-gradient(135deg, #F4C95D 0%, #e24e93 60%, #F4C95D 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 2px 24px rgba(244,201,93,0.55))",
              }}
            >
              20
            </span>
          </motion.div>
          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs font-bold uppercase tracking-[0.4em] text-slate-400"
          >
            Years of pure magic ✨
          </motion.p>
        </motion.div>

        {/* Sparkle decorative subtitle */}
        <motion.div 
          variants={itemVariants} 
          className="inline-flex items-center gap-2 bg-white/60 border border-white/80 rounded-full px-4 py-1.5 shadow-sm text-xs font-semibold tracking-widest text-slate-500 uppercase"
        >
          <Sparkles size={14} className="text-themeGold animate-spin-slow" />
          <span>A Storybook Made For You</span>
          <Sparkles size={14} className="text-themeGold animate-spin-slow" />
        </motion.div>

        {/* Large Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-3xl md:text-5xl lg:text-6xl font-serif text-slate-800 font-extrabold leading-tight tracking-tight px-2"
        >
          {CONFIG.heroHeading}
        </motion.h1>

        {/* Name Banner */}
        <motion.div 
          variants={itemVariants}
          className="relative inline-block"
        >
          <motion.div
            animate={{ rotate: [-1, 1, -1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-white/85 backdrop-blur-md px-100 py-4 rounded-3xl shadow-xl border border-white/50 relative"
          >
            {/* Sparkly corner accents */}
            <div className="absolute -top-3 -left-3 text-2xl">✨</div>
            <div className="absolute -bottom-3 -right-3 text-2xl">🌸</div>

            <h2 className="text-3xl md:text-5xl font-sans font-extrabold bg-gradient-to-r from-slate-800 via-[#e24e93] to-slate-800 bg-clip-text text-transparent">
              {CONFIG.heroGreeting}
            </h2>
          </motion.div>
        </motion.div>

        {/* One word at a time subheadings */}
        <motion.div
          variants={tagContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-3 pt-6"
        >
          {CONFIG.traits.map((trait, idx) => (
            <motion.span
              key={idx}
              variants={tagVariants}
              whileHover={{ scale: 1.1, rotate: idx % 2 === 0 ? 2 : -2 }}
              className="px-5 py-2.5 rounded-2xl text-sm md:text-base font-bold bg-white/70 shadow-sm border border-white/30 text-slate-700 flex items-center gap-1.5"
              style={{
                boxShadow: "0 4px 10px rgba(0,0,0,0.02)",
              }}
            >
              {idx === 0 && "💪"}
              {idx === 1 && "🎨"}
              {idx === 2 && "💖"}
              {idx === 3 && "✨"}
              {idx === 4 && "🚀"}
              {trait}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="flex flex-col items-center gap-1 cursor-pointer z-10"
        onClick={() => {
          document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Scroll to open storybook
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="p-2 bg-white/70 rounded-full border border-white/60 shadow"
        >
          <ChevronDown size={18} className="text-slate-500" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
