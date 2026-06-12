import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const PuppyCompanion = ({ activeSection }) => {
  const [bubbleText, setBubbleText] = useState("");
  const [showBubble, setShowBubble] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [showPuppy, setShowPuppy] = useState(false);

  // Set speech bubble text based on current scroll section
  useEffect(() => {
    let text = "";
    switch (activeSection) {
      case "hero":
        text = "Woof! Today is your special day! ☀️";
        break;
      case "gallery":
        text = "These memories look adorable! 📸🐶";
        break;
      case "letter":
        text = "Ooh, a secret letter! Open it! 💌";
        break;
      case "amazing":
        text = "You are so strong, talented, kind, and bold! 💪✨";
        break;
      case "empowerment":
        text = "An inspiring woman worth celebrating! 🌸";
        break;
      case "sports":
        text = "Can I cheer for your brave heart and kind voice? 🫶🏃‍♀️";
        break;
      case "quote":
        text = "Such beautiful words... makes me wag my tail! 🥰";
        break;
      case "tamil":
        text = "What a beautiful kavithai! ❤️✍️";
        break;
      case "video":
        text = "I helped make this surprise. Watch it! 🎥🐶";
        break;
      case "magic":
        text = "Ooh! Click the big box! I love surprises! 🎁";
        break;
      case "final":
        text = "I hope you smile today. Happy Birthday! 🎂❤️";
        break;
      default:
        text = "";
    }

    if (text) {
      setBubbleText(text);
      setShowBubble(true);
      
      // Auto-hide bubble after 5 seconds on section change, or keep active
      const timer = setTimeout(() => {
        // We can keep it or hide it, let's keep it visible so they always read it
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      setShowBubble(false);
    }
  }, [activeSection]);

  // Make the puppy blink randomly
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000 + Math.random() * 4000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Fade puppy in once password is unlocked
  useEffect(() => {
    if (activeSection !== "loading" && activeSection !== "password") {
      setShowPuppy(true);
    } else {
      setShowPuppy(false);
    }
  }, [activeSection]);

  if (!showPuppy) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 pointer-events-none select-none flex flex-col items-end">
      {/* Speech Bubble */}
      <AnimatePresence>
        {showBubble && bubbleText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="mb-2 max-w-[190px] md:max-w-[220px] bg-white text-slate-800 text-xs md:text-sm font-medium py-2 px-3.5 rounded-2xl shadow-lg border border-themeGold/40 pointer-events-auto relative cursor-pointer"
            onClick={() => setShowBubble(false)}
            whileHover={{ scale: 1.05 }}
          >
            {bubbleText}
            {/* Speech bubble tail */}
            <div className="absolute right-6 -bottom-2 w-3.5 h-3.5 bg-white border-r border-b border-themeGold/40 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* SVG Puppy Container */}
      <motion.div
        className="w-20 h-20 md:w-28 md:h-28 pointer-events-auto cursor-pointer"
        whileHover={{ scale: 1.1 }}
        onClick={() => setShowBubble((prev) => !prev)}
        title="Hi! I'm Sunshine the Retriever 🐶"
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full drop-shadow-md overflow-visible"
        >
          {/* Tail Group (wagging animation) */}
          <g
            className="animate-tail-wag origin-[48px_88px]"
            style={{ transformOrigin: "48px 88px" }}
          >
            {/* Fluffy Tail */}
            <path
              d="M 44 88 C 25 80, 15 95, 12 85 C 10 75, 20 68, 38 78 Z"
              fill="#F4C95D"
            />
            {/* Tail fluff highlights */}
            <path
              d="M 40 86 C 28 80, 20 90, 16 84"
              stroke="#FFF4D6"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Body and Head Group (subtle bounce animation) */}
          <g className="animate-bounce-puppy">
            {/* Back Legs / Sitting Base */}
            <path
              d="M 28 100 C 28 90, 40 85, 50 85 C 65 85, 90 90, 92 100 Z"
              fill="#E5B23C"
            />
            <path
              d="M 45 100 C 45 92, 55 90, 60 90 C 70 90, 85 92, 85 100 Z"
              fill="#F4C95D"
            />

            {/* Front Left Paw */}
            <rect x="52" y="94" width="12" height="14" rx="6" fill="#F4C95D" />
            <circle cx="55" cy="104" r="2.5" fill="#E5B23C" />
            <circle cx="58" cy="105" r="2.5" fill="#E5B23C" />
            <circle cx="61" cy="104" r="2.5" fill="#E5B23C" />

            {/* Front Right Paw */}
            <rect x="72" y="94" width="12" height="14" rx="6" fill="#F4C95D" />
            <circle cx="75" cy="104" r="2.5" fill="#E5B23C" />
            <circle cx="78" cy="105" r="2.5" fill="#E5B23C" />
            <circle cx="81" cy="104" r="2.5" fill="#E5B23C" />

            {/* Main Body */}
            <path
              d="M 42 75 C 42 62, 52 52, 68 52 C 84 52, 94 62, 94 75 C 94 88, 84 96, 68 96 C 52 96, 42 88, 42 75 Z"
              fill="#F4C95D"
            />
            {/* Warm chest fluff */}
            <path
              d="M 52 70 C 52 75, 60 86, 68 86 C 76 86, 84 75, 84 70 C 84 65, 76 56, 68 56 C 60 56, 52 65, 52 70 Z"
              fill="#FFF4D6"
            />

            {/* Head */}
            <circle cx="68" cy="46" r="24" fill="#F4C95D" />
            {/* Cute forehead highlight */}
            <path
              d="M 64 23 C 68 25, 68 35, 68 38 C 68 35, 68 25, 72 23 Z"
              fill="#FFF4D6"
            />

            {/* Left Ear (floppy) */}
            <path
              d="M 45 32 C 34 32, 30 46, 32 55 C 34 62, 44 65, 48 55 Z"
              fill="#E5B23C"
            />
            {/* Left Ear inner */}
            <path
              d="M 43 35 C 37 36, 34 46, 36 52 C 38 56, 44 56, 46 51 Z"
              fill="#FFD6E8"
              opacity="0.6"
            />

            {/* Right Ear (floppy) */}
            <path
              d="M 91 32 C 102 32, 106 46, 104 55 C 102 62, 92 65, 88 55 Z"
              fill="#E5B23C"
            />
            {/* Right Ear inner */}
            <path
              d="M 93 35 C 99 36, 102 46, 100 52 C 98 56, 92 56, 90 51 Z"
              fill="#FFD6E8"
              opacity="0.6"
            />

            {/* Eyes Group */}
            <g>
              {isBlinking ? (
                <>
                  {/* Blinking eyes (lines) */}
                  <path
                    d="M 55 42 Q 60 45, 63 42"
                    stroke="#2D3748"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 73 42 Q 76 45, 81 42"
                    stroke="#2D3748"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : (
                <>
                  {/* Left Eye */}
                  <circle cx="59" cy="42" r="3.5" fill="#2D3748" />
                  <circle cx="58" cy="40.5" r="1.2" fill="#FFFFFF" />
                  {/* Right Eye */}
                  <circle cx="77" cy="42" r="3.5" fill="#2D3748" />
                  <circle cx="76" cy="40.5" r="1.2" fill="#FFFFFF" />
                </>
              )}
            </g>

            {/* Cute Cheeks */}
            <circle cx="52" cy="48" r="3" fill="#FFD6E8" opacity="0.8" />
            <circle cx="84" cy="48" r="3" fill="#FFD6E8" opacity="0.8" />

            {/* Snout */}
            <path
              d="M 60 48 Q 68 53, 76 48 Q 76 56, 68 56 Q 60 56, 60 48 Z"
              fill="#FFF4D6"
            />
            {/* Nose */}
            <path
              d="M 64 47 C 64 44, 72 44, 72 47 C 72 50, 64 50, 64 47 Z"
              fill="#1A202C"
            />
            {/* Mouth lines */}
            <path
              d="M 68 50 L 68 52"
              stroke="#1A202C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 65 52 Q 68 54, 71 52"
              stroke="#1A202C"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Sticking out Tongue */}
            <path
              d="M 66 53 Q 68 62, 70 53 Z"
              fill="#FF8CA3"
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
};

export default PuppyCompanion;
