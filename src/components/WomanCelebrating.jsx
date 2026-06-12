import React from "react";
import { motion } from "framer-motion";
import { Flower } from "lucide-react";

export const WomanCelebrating = () => {
  const sentences = [
    "Not because of how you look.",
    "Not because of what others think.",
    "But because of your strength,",
    "your determination, your kindness,",
    "and the person you choose to become every day."
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.35,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.75,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="empowerment"
      className="min-h-screen bg-gradient-to-b from-[#FFE5EC]/20 via-white to-[#E8D5FF]/20 py-24 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none"
    >
      {/* Decorative slow-spinning SVG Flowers in background */}
      <div className="absolute top-10 left-10 text-themePink/20 w-32 h-32 animate-spin-slow">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          <path d="M50 0 C55 20, 45 20, 50 40 C55 40, 55 20, 60 0 Z" />
          <path d="M50 100 C55 80, 45 80, 50 60 C55 60, 55 80, 60 100 Z" />
          <path d="M0 50 C20 55, 20 45, 40 50 C40 55, 20 55, 0 60 Z" />
          <path d="M100 50 C80 55, 80 45, 60 50 C60 55, 80 55, 100 60 Z" />
          <circle cx="50" cy="50" r="10" fill="#FFF4D6" />
        </svg>
      </div>

      <div className="absolute bottom-10 right-10 text-themePink/20 w-40 h-40 animate-spin-slow" style={{ animationDirection: "reverse" }}>
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          <path d="M50 0 C55 20, 45 20, 50 40 C55 40, 55 20, 60 0 Z" />
          <path d="M50 100 C55 80, 45 80, 50 60 C55 60, 55 80, 60 100 Z" />
          <circle cx="50" cy="50" r="10" fill="#FFF4D6" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-12 z-10">
        
        {/* Small Icon Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center p-3.5 bg-themeRose/80 rounded-full border border-white shadow-sm"
        >
          <Flower className="w-6 h-6 text-[#af2c65] animate-pulse" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-serif font-extrabold text-slate-800 tracking-tight"
        >
          A Woman Worth Celebrating 🌸
        </motion.h2>

        {/* Sequential empowerment sentences */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6 md:space-y-8 max-w-2xl mx-auto px-4"
        >
          {sentences.map((sentence, idx) => {
            const isEmphasized = idx >= 2; // Make the strength sentences pop out with golden pink hues
            return (
              <motion.p
                key={idx}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-120px" }}
                transition={{ delay: idx * 0.08 }}
                className={`${
                  isEmphasized 
                    ? "text-2xl md:text-3xl font-bold text-[#af2c65] leading-relaxed" 
                    : "text-lg md:text-xl font-medium text-slate-500 italic leading-relaxed"
                }`}
              >
                {sentence}
              </motion.p>
            );
          })}
        </motion.div>

        {/* Bottom divider line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 2.2 }}
          className="h-1 bg-themeGold mx-auto rounded-full mt-8"
        />
      </div>
    </section>
  );
};

export default WomanCelebrating;
