import React from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../config";

export const TamilKavithai = () => {
  // Jasmine Flower SVG outline
  const JasmineSvg = ({ className }) => (
    <svg 
      viewBox="0 0 100 100" 
      className={`fill-current text-white drop-shadow-sm select-none ${className}`}
    >
      {/* 5 rounded petals */}
      <circle cx="50" cy="28" r="16" />
      <circle cx="28" cy="45" r="16" />
      <circle cx="36" cy="72" r="16" />
      <circle cx="64" cy="72" r="16" />
      <circle cx="72" cy="45" r="16" />
      {/* Yellow center pistil */}
      <circle cx="50" cy="50" r="10" fill="#F4C95D" />
    </svg>
  );

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="tamil-poem"
      className="min-h-screen bg-gradient-to-b from-[#FFF4D6]/20 via-[#FFE5EC]/30 to-[#E8D5FF]/10 py-24 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none"
    >
      {/* Jasmine flower decorations */}
      <div className="absolute top-12 left-6 md:left-24 w-16 h-16 md:w-24 md:h-24 animate-float-slow">
        <JasmineSvg className="opacity-80" />
      </div>
      <div className="absolute bottom-16 right-6 md:right-24 w-20 h-20 md:w-28 md:h-28 animate-float-medium" style={{ animationDirection: "reverse" }}>
        <JasmineSvg className="opacity-80" />
      </div>
      <div className="absolute top-1/2 right-12 w-12 h-12 opacity-60 animate-spin-slow">
        <JasmineSvg className="opacity-50" />
      </div>
      <div className="absolute bottom-1/3 left-10 w-14 h-14 opacity-60 animate-pulse-subtle">
        <JasmineSvg className="opacity-50" />
      </div>

      <div className="max-w-3xl w-full z-10">
        {/* Poem card wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 70, damping: 15 }}
          className="bg-white/60 backdrop-blur-md rounded-[40px] p-8 md:p-14 border border-white/80 shadow-2xl text-center relative"
        >
          {/* Top Jasmine border overlay */}
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-8 h-8 animate-float-fast"><JasmineSvg /></div>
            <div className="w-8 h-8 animate-float-medium"><JasmineSvg /></div>
            <div className="w-8 h-8 animate-float-slow"><JasmineSvg /></div>
          </div>

          {/* Kavithai Text Container */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-4 md:space-y-6"
          >
            {CONFIG.tamilPoem.map((line, idx) => {
              if (line.trim() === "") {
                // Return an empty spaced divider line
                return <div key={idx} className="h-4 md:h-6" />;
              }
              const isHighlight = line.includes("பிறந்தநாள் வாழ்த்துக்கள்");
              return (
                <motion.p
                  key={idx}
                  variants={lineVariants}
                  className={`font-tamil tracking-wide leading-relaxed ${
                    isHighlight
                      ? "text-2xl md:text-3.5xl font-extrabold text-[#c93f7e] mt-4 filter drop-shadow-sm"
                      : "text-lg md:text-2xl font-bold text-slate-700"
                  }`}
                >
                  {line}
                </motion.p>
              );
            })}
          </motion.div>

          {/* Sparkles decorations inside the card */}
          <div className="absolute top-6 right-8 text-xl animate-pulse">✨</div>
          <div className="absolute bottom-6 left-8 text-xl animate-pulse">✨</div>
        </motion.div>
      </div>
    </section>
  );
};

export default TamilKavithai;
