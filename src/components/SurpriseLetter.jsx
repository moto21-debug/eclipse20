import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, Heart, Sparkles, CornerDownLeft } from "lucide-react";
import { CONFIG } from "../config";

export const SurpriseLetter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    } else {
      setIsZoomed(true);
    }
  };

  return (
    <section 
      id="letter" 
      className="min-h-screen bg-gradient-to-b from-[#E8D5FF]/10 via-[#FFE5EC]/20 to-[#FFF4D6]/20 py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none"
    >
      {/* Decorative floral backgrounds */}
      <div className="absolute top-10 right-[-50px] text-8xl opacity-15 rotate-45 select-none">🌸</div>
      <div className="absolute bottom-10 left-[-50px] text-8xl opacity-15 -rotate-45 select-none">🌸</div>

      <div className="max-w-4xl w-full flex flex-col items-center space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-800 tracking-tight">
            A Handwritten Surprise 💌
          </h2>
          <p className="text-sm md:text-base font-sans text-slate-500">
            {!isOpen ? "Tap the sealed envelope to open and read its contents." : "Tap the letter to read it in full screen."}
          </p>
          <div className="h-1 w-20 bg-themeGold mx-auto rounded-full mt-2" />
        </div>

        {/* Interactive Envelope Area */}
        <div className="relative w-full max-w-[400px] h-[300px] flex items-center justify-center mt-6">
          
          {/* Main Envelope Body */}
          <motion.div
            onClick={handleEnvelopeClick}
            className="w-[320px] md:w-[360px] h-[220px] md:h-[240px] bg-[#fbcbe2] rounded-2xl relative shadow-2xl border border-white/40 cursor-pointer flex items-center justify-center z-20"
            style={{ perspective: 1000 }}
          >
            {/* Top flap */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-0 w-0 border-l-[160px] md:border-l-[180px] border-r-[160px] md:border-r-[180px] border-t-[110px] md:border-t-[120px] border-l-transparent border-r-transparent border-t-[#f6afcf] rounded-t-2xl z-30"
              style={{ transformOrigin: "top" }}
              animate={isOpen ? { rotateX: 180, zIndex: 0, opacity: 0.9 } : { rotateX: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />

            {/* Left and Right inner folds of the envelope */}
            <div className="absolute inset-0 bg-transparent rounded-2xl overflow-hidden pointer-events-none z-20">
              {/* Left fold */}
              <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[160px] md:border-l-[180px] border-b-[220px] md:border-b-[240px] border-t-transparent border-r-transparent border-l-[#ffcbe4] opacity-95" />
              {/* Right fold */}
              <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[160px] md:border-r-[180px] border-b-[220px] md:border-b-[240px] border-t-transparent border-l-transparent border-r-[#ffd2e7] opacity-95" />
              {/* Bottom fold */}
              <div className="absolute bottom-0 left-0 right-0 h-0 w-0 border-l-[160px] md:border-l-[180px] border-r-[160px] md:border-r-[180px] border-b-[130px] md:border-b-[140px] border-l-transparent border-r-transparent border-b-[#fbaecf]" />
            </div>

            {/* Heart Seal (Clickable button to trigger open) */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div
                  exit={{ scale: 0, rotate: 180, opacity: 0, transition: { duration: 0.4 } }}
                  className="absolute z-40 bg-white p-3.5 rounded-full shadow-lg border border-themeRose flex items-center justify-center text-[#e04085]"
                  animate={{ scale: [1, 1.1, 1] }}
                  key="seal"
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Heart className="w-6 h-6 fill-current" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* The Letter inside the envelope */}
            <motion.div
              className="absolute left-4 right-4 bg-white rounded-xl shadow-md border border-slate-100 p-4 font-cursive paper-texture cursor-pointer overflow-hidden z-10"
              style={{
                height: "220px",
                bottom: "10px",
              }}
              animate={
                isOpen
                  ? {
                      y: -140,
                      scale: 1.05,
                      rotate: -2,
                      boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
                    }
                  : { y: 0, scale: 0.9, rotate: 0 }
              }
              transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
            >
              {/* Peek inside the letter */}
              <div className="text-center space-y-2 pointer-events-none mt-2">
                <h3 className="text-lg md:text-xl font-bold text-[#af2c65] border-b border-themeRose pb-1 flex items-center justify-center gap-1.5">
                  <MailOpen className="w-4 h-4" />
                  <span>{CONFIG.letterHeading}</span>
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed line-clamp-4">
                  {CONFIG.letterContent}
                </p>
                <div className="text-xs text-slate-400 mt-2 font-sans tracking-widest uppercase">
                  Click to Zoom & Read 🔍
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Direct instructions after opening */}
        {isOpen && !isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-xs md:text-sm font-semibold text-[#af2c65] bg-[#fff0f6] px-4 py-2 rounded-full shadow-inner border border-themeRose/40"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span>Click the sliding letter to expand and read properly!</span>
            <CornerDownLeft size={14} />
          </motion.div>
        )}
      </div>

      {/* Expanded Letter Lightbox */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setIsZoomed(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="w-full max-w-2xl max-h-[85vh] bg-white rounded-3xl p-6 md:p-10 shadow-2xl relative border border-slate-100 paper-texture overflow-y-auto pointer-events-auto cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Stamp Seal ornament */}
              <div className="absolute top-4 right-6 text-5xl opacity-45 select-none hidden md:block">💌</div>

              {/* Close Button */}
              <button
                className="absolute top-4 right-4 p-2 bg-[#fff0f6] hover:bg-[#ffe0ec] text-[#b0306c] rounded-full transition-all border border-themeRose"
                onClick={() => setIsZoomed(false)}
              >
                Close
              </button>

              {/* Letter Content */}
              <div className="space-y-6 text-slate-800 pr-1 md:pr-3">
                <h2 className="text-2xl md:text-3xl font-extrabold font-serif text-[#af2c65] border-b-2 border-themeRose pb-3 flex items-center gap-2">
                  <span>💌</span> {CONFIG.letterHeading}
                </h2>
                
                {/* Formatting letter text with spacing */}
                <div className="font-cursive text-xl md:text-2xl leading-loose text-slate-700 whitespace-pre-wrap">
                  {CONFIG.letterContent}
                </div>

                <div className="border-t border-themeRose/40 pt-4 flex justify-between items-center text-xs font-sans text-slate-400 uppercase tracking-widest">
                  <span>Sunshine Edition</span>
                  <span>May 2026</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SurpriseLetter;
