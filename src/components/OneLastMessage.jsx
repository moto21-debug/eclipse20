import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, X } from "lucide-react";
import { CONFIG } from "../config";

export const OneLastMessage = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Blinking animation for the modal puppy
  const [isBlinking, setIsBlinking] = useState(false);
  React.useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <section
      id="last-message"
      className="bg-[#100d1a] py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-6 z-10">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-[#fbaecf]">
          Before You Close The Book
        </h3>
        
        {/* Pulse glowing action button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 214, 232, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="px-8 py-5 rounded-full bg-gradient-to-r from-themePink to-[#f6afcf] hover:from-[#f6afcf] hover:to-themeGold text-slate-900 font-bold font-sans text-lg md:text-xl shadow-xl flex items-center justify-center gap-2 border-2 border-white/60 mx-auto"
        >
          <span>🐶</span>
          <span>One Last Message</span>
        </motion.button>
      </div>

      {/* Modal overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="bg-white rounded-[40px] p-8 md:p-10 max-w-sm w-full shadow-2xl border border-slate-100 cursor-default relative text-center flex flex-col items-center space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-all border border-slate-200"
                onClick={() => setIsOpen(false)}
              >
                <X size={18} />
              </button>

              {/* Animated Big Puppy SVG */}
              <div className="w-36 h-36 relative">
                <svg
                  viewBox="0 0 120 120"
                  className="w-full h-full drop-shadow-md overflow-visible"
                >
                  {/* Tail (wagging fast) */}
                  <g
                    className="animate-tail-wag origin-[48px_88px]"
                    style={{ transformOrigin: "48px 88px", animationDuration: "0.2s" }}
                  >
                    <path
                      d="M 44 88 C 25 80, 15 95, 12 85 C 10 75, 20 68, 38 78 Z"
                      fill="#F4C95D"
                    />
                  </g>

                  {/* Body and Head Group (exaggerated bounce) */}
                  <g className="animate-bounce-puppy" style={{ animationDuration: "1.5s" }}>
                    {/* Feet */}
                    <path
                      d="M 28 100 C 28 90, 40 85, 50 85 C 65 85, 90 90, 92 100 Z"
                      fill="#E5B23C"
                    />
                    <path
                      d="M 45 100 C 45 92, 55 90, 60 90 C 70 90, 85 92, 85 100 Z"
                      fill="#F4C95D"
                    />

                    {/* Front paws raised / waving */}
                    <motion.g
                      animate={{ rotate: [-10, 10, -10] }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "58px 90px" }}
                    >
                      <rect x="52" y="86" width="12" height="14" rx="6" fill="#F4C95D" />
                      <circle cx="58" cy="89" r="2" fill="#E5B23C" />
                    </motion.g>

                    <motion.g
                      animate={{ rotate: [10, -10, 10] }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "78px 90px" }}
                    >
                      <rect x="72" y="86" width="12" height="14" rx="6" fill="#F4C95D" />
                      <circle cx="78" cy="89" r="2" fill="#E5B23C" />
                    </motion.g>

                    {/* Body */}
                    <path
                      d="M 42 75 C 42 62, 52 52, 68 52 C 84 52, 94 62, 94 75 C 94 88, 84 96, 68 96 C 52 96, 42 88, 42 75 Z"
                      fill="#F4C95D"
                    />
                    <path
                      d="M 52 70 C 52 75, 60 86, 68 86 C 76 86, 84 75, 84 70 C 84 65, 76 56, 68 56 C 60 56, 52 65, 52 70 Z"
                      fill="#FFF4D6"
                    />

                    {/* Head */}
                    <circle cx="68" cy="46" r="24" fill="#F4C95D" />
                    
                    {/* Left Ear */}
                    <path
                      d="M 45 32 C 34 32, 30 46, 32 55 C 34 62, 44 65, 48 55 Z"
                      fill="#E5B23C"
                    />
                    {/* Right Ear */}
                    <path
                      d="M 91 32 C 102 32, 106 46, 104 55 C 102 62, 92 65, 88 55 Z"
                      fill="#E5B23C"
                    />

                    {/* Blinking eyes */}
                    {isBlinking ? (
                      <>
                        <path d="M 55 42 Q 60 45, 63 42" stroke="#2D3748" strokeWidth="3" strokeLinecap="round" fill="none" />
                        <path d="M 73 42 Q 76 45, 81 42" stroke="#2D3748" strokeWidth="3" strokeLinecap="round" fill="none" />
                      </>
                    ) : (
                      <>
                        <circle cx="59" cy="42" r="3" fill="#2D3748" />
                        <circle cx="58" cy="40.5" r="1" fill="#FFFFFF" />
                        <circle cx="77" cy="42" r="3" fill="#2D3748" />
                        <circle cx="76" cy="40.5" r="1" fill="#FFFFFF" />
                      </>
                    )}

                    {/* Cheeks */}
                    <circle cx="52" cy="48" r="3" fill="#FFD6E8" opacity="0.8" />
                    <circle cx="84" cy="48" r="3" fill="#FFD6E8" opacity="0.8" />

                    {/* Snout */}
                    <path d="M 60 48 Q 68 53, 76 48 Q 76 56, 68 56 Q 60 56, 60 48 Z" fill="#FFF4D6" />
                    <path d="M 64 47 C 64 44, 72 44, 72 47 C 72 50, 64 50, 64 47 Z" fill="#1A202C" />
                    
                    {/* Waving Tongue */}
                    <motion.path
                      d="M 66 53 Q 68 64, 70 53 Z"
                      fill="#FF8CA3"
                      animate={{ scaleY: [1, 1.3, 1] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                    />
                  </g>
                </svg>
              </div>

              {/* Message Content */}
              <div className="space-y-4">
                <div className="bg-[#fff0f6] px-4 py-1.5 rounded-full inline-block border border-themeRose/60 text-xs font-bold text-[#c93f7e] tracking-widest uppercase">
                  Woof! 🐾
                </div>

                <p className="font-serif text-lg md:text-xl font-bold text-slate-800 leading-relaxed px-2">
                  {CONFIG.lastMessageText}
                </p>
              </div>

              <div className="w-full border-t border-slate-100 pt-4 flex justify-center text-red-500">
                <Heart className="w-6 h-6 fill-current animate-pulse" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OneLastMessage;
