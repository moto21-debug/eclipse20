import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

// ─── Individual Talent Card ────────────────────────────────────────────────────
const TalentCard = ({ talent, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 70, damping: 14, delay: index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered((h) => !h)}
      className="relative rounded-[32px] overflow-hidden cursor-pointer group"
      style={{ minHeight: 280 }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{ background: talent.gradient }}
      />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, white 1px, transparent 0),
                            radial-gradient(circle at 80% 20%, white 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Shine sweep */}
      <motion.div
        animate={{ x: ["-200%", "200%"] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: index * 0.6 }}
        className="absolute top-0 bottom-0 w-1/4 bg-white/15 skew-x-12 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-7 md:p-8">
        {/* Top: big emoji + number */}
        <div className="flex items-start justify-between">
          <motion.span
            animate={hovered ? { scale: 1.2, rotate: [-5, 5, 0] } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.4 }}
            className="text-5xl md:text-6xl drop-shadow-lg"
          >
            {talent.emoji}
          </motion.span>
          <span className="text-white/20 font-extrabold font-serif text-6xl md:text-7xl leading-none select-none">
            0{index + 1}
          </span>
        </div>

        {/* Bottom: info */}
        <div className="space-y-2 mt-6">
          <h3 className="text-xl md:text-2xl font-extrabold font-serif text-white drop-shadow">
            {talent.title}
          </h3>

          {/* Reveal description on hover */}
          <motion.p
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
            transition={{ duration: 0.35 }}
            className="text-sm text-white/90 leading-relaxed"
          >
            {talent.desc}
          </motion.p>

          {/* Tag pill — always visible */}
          <motion.div
            animate={{ opacity: hovered ? 0 : 1, y: hovered ? -6 : 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-1.5 bg-white/20 border border-white/30 rounded-full px-3 py-1 text-xs font-semibold text-white tracking-wide"
          >
            <span>{talent.tag}</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Highlight Quote Strip ─────────────────────────────────────────────────────
const TraitStrip = ({ traits }) => (
  <div className="overflow-hidden">
    <motion.div
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      className="flex gap-6 whitespace-nowrap"
    >
      {[...traits, ...traits].map((t, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-white/60 shadow-sm text-sm font-bold text-slate-700 flex-shrink-0"
        >
          <span>{t.icon}</span> {t.label}
        </span>
      ))}
    </motion.div>
  </div>
);

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────
export const SportsShowcase = () => {

  const talents = [
    {
      emoji: "💃",
      title: "Born to Dance",
      desc: "Every move you make feels like the music wrote itself for you. I watch you dance and forget the rest of the world exists.",
      tag: "🎵 Rhythm & Grace",
      gradient: "linear-gradient(135deg, #e24e93 0%, #f4a261 100%)",
    },
    {
      emoji: "🗣️",
      title: "Kind Voice, Brave Heart",
      desc: "You speak kindly, you stand bold when things get hard, and you always carry a caring heart that looks after me.",
      tag: "🏆 Bold & Caring",
      gradient: "linear-gradient(135deg, #6c48c5 0%, #38b2ac 100%)",
    },
    {
      emoji: "🎨",
      title: "Artist at Heart",
      desc: "You hold a pencil and suddenly the page starts feeling things. Your art doesn't just look beautiful — it speaks, quietly, straight to me.",
      tag: "✏️ Creative Visionary",
      gradient: "linear-gradient(135deg, #F4C95D 0%, #e24e93 100%)",
    },
    {
      emoji: "🏃‍♀️",
      title: "Runs Like the Wind",
      desc: "You run like you're chasing something only you can see — and watching you, I almost believe I can see it too.",
      tag: "⚡ Unstoppable Energy",
      gradient: "linear-gradient(135deg, #11998e 0%, #6c48c5 100%)",
    },
  ];

  const traits = [
    { icon: "💃", label: "Dancer" },
    { icon: "🗣️", label: "Kind Voice" },
    { icon: "🫶", label: "Caring Heart" },
    { icon: "🎨", label: "Artist & Drawer" },
    { icon: "🏃‍♀️", label: "Runner" },
    { icon: "🌟", label: "Multi-Talented" },
    { icon: "💡", label: "Creative Mind" },
    { icon: "🔥", label: "Passionate" },
    { icon: "✨", label: "One of a Kind" },
  ];

  return (
    <section
      id="sports"
      className="bg-gradient-to-b from-[#E8D5FF]/10 via-white to-[#FFF4D6]/20 py-24 px-6 select-none relative overflow-hidden"
    >
      {/* Blob decorations */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-themePink/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-themeLavender/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">

        {/* ── Header ── */}
        <div className="text-center space-y-5 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/70 border border-themeGold/30 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-slate-500 shadow-sm"
          >
            <span>🌟</span> Your World of Talents
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold font-serif text-slate-800 leading-tight"
          >
            You Do It All —{" "}
            <span className="bg-gradient-to-r from-[#e24e93] to-themeGold bg-clip-text text-transparent">
              And You Do It Beautifully.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-sans text-base leading-relaxed"
          >
            Some people master one thing. You choose to master everything that moves your soul —
            the stage, the track, the canvas, and everything in between.
          </motion.p>
        </div>

        {/* ── Scrolling Trait Pills ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <TraitStrip traits={traits} />
        </motion.div>

        {/* ── 2×2 Talent Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {talents.map((talent, i) => (
            <TalentCard key={i} talent={talent} index={i} />
          ))}
        </div>

        {/* ── Closing Centrepiece ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 55, damping: 14 }}
          className="relative rounded-[40px] overflow-hidden p-[3px]"
          style={{
            background: "linear-gradient(135deg, #FFD6E8, #F4C95D, #E8D5FF, #FFE5EC)",
          }}
        >
          <div className="bg-white/90 backdrop-blur-xl rounded-[38px] px-8 md:px-16 py-12 md:py-14 text-center space-y-4 relative">
            {/* Floating emoji accents */}
            {["💃", "🏸", "🎨", "🏃‍♀️"].map((e, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl md:text-3xl pointer-events-none select-none opacity-20"
                style={{
                  top: `${15 + (i % 2) * 60}%`,
                  left: i < 2 ? `${5 + i * 5}%` : `${80 + (i - 2) * 6}%`,
                }}
                animate={{ y: [-6, 6, -6], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.6 }}
              >
                {e}
              </motion.span>
            ))}

            <p className="text-3xl md:text-5xl font-extrabold font-serif text-slate-800 leading-snug relative z-10">
              "Rare is the person who dances with their heart,{" "}
              <span className="bg-gradient-to-r from-[#e24e93] to-[#6c48c5] bg-clip-text text-transparent">
                draws with their soul,
              </span>{" "}
              and still finds time to{" "}
              <span className="bg-gradient-to-r from-themeGold to-[#11998e] bg-clip-text text-transparent">
                win the race. And you do it all with a smile that lights up the world."
              </span>
            </p>

            <p className="text-xs font-sans text-slate-400 tracking-widest uppercase relative z-10">
              The stage · The track · The canvas · The heart — All yours.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default SportsShowcase;
