import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart, Mail } from "lucide-react";

export const PasswordGate = ({ onAccessGranted }) => {
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const inputVal = nickname.trim();

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ password: inputVal }),
      });

      if (!response.ok) {
        throw new Error("Invalid password");
      }

      setIsSuccess(true);
      setError(false);
      
      // Delay transition to Hero so they see the success state
      setTimeout(() => {
        onAccessGranted();
      }, 1500);
    } catch {
      setError(true);
      setNickname("");
      // Clear error after animation
      setTimeout(() => setError(false), 2000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-tr from-themeRose via-white to-themeLavender p-4 select-none"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Sparkles background inside gate */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-themePink"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 20}px`,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-full max-w-md glass-card rounded-[32px] p-8 md:p-10 shadow-2xl relative border border-white/50 text-center"
      >
        {/* Floating Heart Ring decoration */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="bg-gradient-to-r from-themePink to-themeRose p-5 rounded-full shadow-lg border-4 border-white relative flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-themePink/30 rounded-full filter blur"
            />
            {isSuccess ? (
              <Check className="text-white w-8 h-8 relative z-10" />
            ) : (
              <Mail className="text-white w-8 h-8 relative z-10 animate-pulse-subtle" />
            )}
          </motion.div>
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-serif text-slate-800 tracking-wide flex items-center justify-center gap-2">
              💌 Secret Birthday Surprise
            </h1>
            <p className="text-sm font-sans text-slate-500 mt-2">
              A little something made just for you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <label
                htmlFor="nickname"
                className="block text-xs font-semibold text-slate-400 uppercase tracking-widest text-left mb-2 ml-1"
              >
                Enter your nickname
              </label>
              
              <motion.div
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <input
                  type="text"
                  id="nickname"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Hint: Your special code/nickname..."
                  disabled={isSuccess || isSubmitting}
                  className={`w-full bg-white/80 border ${
                    error 
                      ? "border-red-400 focus:ring-red-300" 
                      : isSuccess 
                      ? "border-green-400 focus:ring-green-300 text-green-600" 
                      : "border-themePink focus:ring-themePink/50"
                  } focus:border-themeGold focus:outline-none focus:ring-4 rounded-2xl py-3.5 px-5 text-center text-lg font-sans text-slate-700 shadow-inner transition-all duration-300 placeholder-slate-400`}
                  autoComplete="off"
                  autoFocus
                />
              </motion.div>
              
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-red-500 font-medium mt-2"
                  >
                    Oops! Try again. (Hint: Think of sunbeams or your name) 🐶
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: isSuccess ? 1 : 1.03 }}
              whileTap={{ scale: isSuccess ? 1 : 0.98 }}
              disabled={isSuccess || isSubmitting}
              type="submit"
              className={`w-full py-4 rounded-2xl font-bold font-sans tracking-wider uppercase transition-all duration-300 shadow-md ${
                isSuccess
                  ? "bg-green-500 hover:bg-green-500 text-white cursor-default"
                  : "bg-gradient-to-r from-themePink via-[#ffc6df] to-themeGold text-slate-800 hover:shadow-lg hover:brightness-105"
              }`}
            >
              {isSuccess ? (
                <span className="flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5 fill-current animate-ping" />
                  ✨ Access Granted ✨
                </span>
              ) : isSubmitting ? (
                "Checking..."
              ) : (
                "Open Envelope"
              )}
            </motion.button>
          </form>
          
          <div className="pt-2 text-xs text-slate-400">
            <p>Made with love & golden sunshine 🐶✨</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PasswordGate;
