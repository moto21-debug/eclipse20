import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export const FinalSection = () => {
  // Generate random twinkling stars
  const stars = Array.from({ length: 40 }).map((_, i) => {
    const size = 2 + Math.random() * 4;
    const top = Math.random() * 100;
    const left = Math.random() * 100;
    const duration = 2 + Math.random() * 4;
    const delay = Math.random() * 3;

    return { id: i, size, top, left, duration, delay };
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.8,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="final"
      className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-[#1e1b29] py-24 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none text-white"
    >
      {/* Twinkling Stars Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              top: `${star.top}%`,
              left: `${star.left}%`,
              boxShadow: "0 0 10px 1px rgba(255, 255, 255, 0.8)",
            }}
            animate={{
              opacity: [0.1, 1, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content Card */}
      <div className="max-w-3xl w-full z-10 text-center space-y-12">
        
        {/* Floating Glowing Stars */}
        <div className="flex justify-center gap-6 relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-themeGold drop-shadow-[0_0_15px_rgba(244,201,93,0.8)]"
          >
            <Star size={36} className="fill-current" />
          </motion.div>
          
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] mt-[-10px]"
          >
            <Star size={24} className="fill-current" />
          </motion.div>

          <motion.div
            className="text-themeGold drop-shadow-[0_0_15px_rgba(244,201,93,0.8)]"
            animate={{ scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Star size={28} className="fill-current" />
          </motion.div>
        </div>

        {/* Story Text Box (Sequential lines) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="glass-card-dark rounded-[40px] p-8 md:p-16 shadow-2xl border border-white/10 space-y-8 backdrop-blur-xl"
        >
          <div className="space-y-4 md:space-y-6">
            <motion.p variants={textVariants} className="text-lg md:text-2xl text-slate-300 font-sans tracking-wide">
              You are beautiful.
            </motion.p>
            <motion.p variants={textVariants} className="text-lg md:text-2xl text-slate-300 font-sans tracking-wide">
              You are talented.
            </motion.p>
            <motion.p variants={textVariants} className="text-lg md:text-2xl text-slate-300 font-sans tracking-wide">
              You are strong.
            </motion.p>
            
            <motion.p variants={textVariants} className="text-xl md:text-3xl font-serif italic text-themeGold font-bold py-2">
              And then there are rare people who are all three.
            </motion.p>
            
            <motion.p variants={textVariants} className="text-2xl md:text-3.5xl font-extrabold text-themeRose tracking-wide">
              You are one of them.
            </motion.p>
          </div>

          <motion.div
            variants={textVariants}
            className="border-t border-white/10 pt-8 space-y-3"
          >
            <p className="text-sm font-sans uppercase tracking-[0.4em] text-themeGold/70">
              Celebrating 20 wonderful years of you
            </p>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold bg-gradient-to-r from-themePink via-themeGold to-white bg-clip-text text-transparent drop-shadow">
              Happy 20th Birthday ❤️
            </h1>
            <p className="text-white/40 text-sm font-cursive">Here's to the best decade yet ✨</p>
          </motion.div>
        </motion.div>

        {/* Small footer brand */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ delay: 4.8 }}
          className="text-xs text-slate-500 uppercase tracking-widest"
        >
          Written in the stars for you
        </motion.div>
      </div>
    </section>
  );
};

export default FinalSection;
