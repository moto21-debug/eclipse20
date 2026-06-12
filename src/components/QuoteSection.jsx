import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { CONFIG } from "../config";

export const QuoteSection = () => {
  const letters = Array.from(CONFIG.quoteText);

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.035, // speed of typewriter typing
        delayChildren: 0.3,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.1,
        ease: "linear",
      },
    },
  };

  return (
    <section
      id="quote"
      className="min-h-[70vh] bg-gradient-to-b from-[#FFF4D6]/20 via-[#FFE5EC]/10 to-[#E8D5FF]/20 py-24 px-6 flex items-center justify-center select-none relative overflow-hidden"
    >
      {/* Decorative background sparkles */}
      <div className="absolute top-1/4 left-1/3 text-3xl text-themeGold/30 animate-pulse-subtle">✨</div>
      <div className="absolute bottom-1/3 right-1/4 text-4xl text-themePink/30 animate-pulse-subtle">🌸</div>

      <div className="max-w-3xl w-full">
        {/* Glassmorphic Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 70, damping: 15 }}
          className="glass-card rounded-[36px] p-8 md:p-14 shadow-2xl border border-white/60 text-center relative flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Big Quote watermark */}
          <div className="absolute -top-6 left-6 text-slate-100 text-9xl font-serif pointer-events-none select-none">
            “
          </div>

          <div className="bg-themeRose/50 p-4 rounded-full border border-white shadow-sm mb-6 flex items-center justify-center text-[#e24e93]">
            <Quote size={26} className="fill-current" />
          </div>

          {/* Typewriter text */}
          <motion.h3
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-2xl md:text-4xl font-serif font-bold italic text-slate-800 leading-relaxed px-2 md:px-4"
          >
            {letters.map((char, index) => (
              <motion.span key={index} variants={letterVariants}>
                {char}
              </motion.span>
            ))}
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 4.5, duration: 0.6 }} // appear after typing is finished
            className="mt-8 text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"
          >
            <div className="w-8 h-[1px] bg-slate-200" />
            <span>Dedicated To Your Radiant Soul</span>
            <div className="w-8 h-[1px] bg-slate-200" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;
