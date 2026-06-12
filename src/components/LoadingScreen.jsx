import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    // Increment loading progress bar
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 20); // 2 seconds total loading

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Trigger gift opening animation before completing loading screen
      const delayTimer = setTimeout(() => {
        setIsOpening(true);
      }, 500);

      const completeTimer = setTimeout(() => {
        onComplete();
      }, 1800);

      return () => {
        clearTimeout(delayTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-tr from-themePink via-themeRose to-themeCream select-none"
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Sparkles background inside loading */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-themeGold"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1.2, 0],
              rotate: [0, 180, 360],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Sparkles size={20 + Math.random() * 20} />
          </motion.div>
        ))}
      </div>

      <div className="relative flex flex-col items-center text-center px-4 max-w-md z-10">
        {/* Gift Animation */}
        <motion.div
          animate={
            isOpening
              ? {
                  scale: [1, 1.4, 0.2, 5],
                  rotate: [0, -10, 10, -10, 360],
                  opacity: [1, 1, 1, 0],
                }
              : {
                  y: [0, -15, 0],
                  scale: [1, 1.05, 1],
                }
          }
          transition={
            isOpening
              ? { duration: 1.2, ease: "easeInOut" }
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative bg-white/70 p-6 md:p-8 rounded-full shadow-2xl border border-white/60 mb-8 cursor-pointer"
        >
          {isOpening ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 2] }}
              className="absolute inset-0 bg-themeGold rounded-full filter blur-xl opacity-80"
            />
          ) : null}

          <Gift size={64} className="text-themeGold drop-shadow-md relative z-10" />
        </motion.div>

        {/* Text and progress */}
        <AnimatePresence mode="wait">
          {!isOpening ? (
            <motion.div
              key="loading-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold font-sans text-slate-800 tracking-wide flex items-center justify-center gap-2">
                <span>🎁</span> Preparing something special...
              </h2>
              
              {/* Progress bar container */}
              <div className="w-64 h-2.5 bg-white/60 rounded-full overflow-hidden border border-white/40 shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-themeGold to-[#e0b343] rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>

              <p className="text-xs text-slate-500 font-sans tracking-widest uppercase">
                Loading storybook {progress}%
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="surprise-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <h1 className="text-3xl font-extrabold font-serif text-slate-800 leading-normal">
                Accessing Surprise ✨
              </h1>
              <p className="text-sm font-sans text-slate-600">
                Opening the golden sunshine gates...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
