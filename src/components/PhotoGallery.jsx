import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Quote } from "lucide-react";
import { CONFIG } from "../config";

// ─── Full-screen lightbox ────────────────────────────────────────────────────
const Lightbox = ({ photo, onClose }) => (
  <AnimatePresence>
    {photo && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.button
          className="absolute top-5 right-5 p-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full transition-all"
          onClick={onClose}
        >
          <X size={22} />
        </motion.button>

        <motion.div
          initial={{ scale: 0.88, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.88, y: 20, opacity: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="flex flex-col md:flex-row gap-0 max-w-4xl w-full bg-white rounded-[32px] overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Photo side */}
          <div className="md:w-1/2 aspect-[4/5] md:aspect-auto relative">
            <img
              src={photo.url}
              alt={photo.tag}
              className="w-full h-full object-cover"
            />
            {/* Tag pill on photo */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 border border-white/60 shadow">
              {photo.tag}
            </div>
          </div>

          {/* Quote side */}
          <div className="md:w-1/2 flex flex-col justify-center p-8 md:p-10 space-y-6 bg-gradient-to-br from-themeRose/30 via-white to-themeCream/40">
            <div className="text-themeGold">
              <Quote size={36} className="fill-current opacity-60" />
            </div>

            <p className="font-cursive text-2xl md:text-3xl text-slate-800 leading-relaxed">
              {photo.quote}
            </p>

            <div className="w-12 h-1 bg-gradient-to-r from-themeGold to-themePink rounded-full" />

            <p className="text-xs font-sans text-slate-400 uppercase tracking-widest">
              ✨ A memory kept forever
            </p>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Single story spread ──────────────────────────────────────────────────────
const StorySpread = ({ photo, index, onOpen }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 55, damping: 14 }}
      className={`flex flex-col ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      } gap-8 md:gap-14 items-center`}
    >
      {/* ── Photo Polaroid ── */}
      <motion.div
        whileHover={{ scale: 1.03, rotate: 0 }}
        style={{ rotate: photo.rotation }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        onClick={() => onOpen(photo)}
        className="relative flex-shrink-0 w-full max-w-[300px] md:max-w-[340px] cursor-zoom-in group"
      >
        {/* Washi tape */}
        <div
          className={`absolute -top-4 ${
            isEven ? "left-8" : "right-8"
          } w-24 h-6 rounded-sm shadow-sm opacity-90 z-10`}
          style={{
            background:
              index % 3 === 0
                ? "rgba(255,214,232,0.85)"
                : index % 3 === 1
                ? "rgba(232,213,255,0.85)"
                : "rgba(244,201,93,0.7)",
          }}
        />

        {/* Polaroid frame */}
        <div className="bg-white p-3.5 pb-10 rounded-lg shadow-2xl border border-slate-100 relative">
          <div className="overflow-hidden rounded aspect-[4/5] bg-slate-50">
            <img
              src={photo.url}
              alt={photo.tag}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Tag inside polaroid bottom */}
          <div className="absolute bottom-3 left-0 right-0 text-center">
            <span className="font-cursive text-base text-slate-500">{photo.tag}</span>
          </div>
        </div>

        {/* "Click to open" hint */}
        <div className="absolute bottom-2 right-2 bg-white/90 text-xs text-slate-400 px-2 py-0.5 rounded-full border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm font-sans">
          Click to read ✨
        </div>
      </motion.div>

      {/* ── Quote & Poem ── */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.15, type: "spring", stiffness: 60, damping: 14 }}
        className="flex-1 space-y-5 text-center md:text-left"
      >
        {/* Number accent */}
        <span className="font-serif font-extrabold text-7xl md:text-8xl text-slate-100 select-none leading-none">
          0{index + 1}
        </span>

        {/* Tag pill */}
        <div className="-mt-8 flex justify-center md:justify-start">
          <span className="inline-flex items-center gap-1.5 bg-white/80 border border-white/60 shadow-sm rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-500">
            {photo.tag}
          </span>
        </div>

        {/* The Quote */}
        <div className="relative pl-0 md:pl-5 border-l-0 md:border-l-4 md:border-themeGold/40">
          <Quote
            size={28}
            className="text-themeGold/50 fill-current mb-2 hidden md:block"
          />
          <p className="font-cursive text-2xl md:text-3xl lg:text-4xl text-slate-800 leading-relaxed">
            {photo.quote}
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 justify-center md:justify-start">
          <div className="h-px w-8 bg-themeGold/60 rounded" />
          <span className="text-xs font-sans text-slate-400 tracking-widest uppercase">
            With love ✨
          </span>
          <div className="h-px w-8 bg-themeGold/60 rounded" />
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────
export const PhotoGallery = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="gallery"
      className="min-h-screen bg-gradient-to-b from-[#FFF4D6]/20 via-white to-[#FFE5EC]/20 py-20 px-6 select-none relative overflow-hidden"
    >
      {/* Soft bg blobs */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-themePink/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-themeLavender/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">

        {/* ── Header ── */}
        <div className="text-center space-y-3 max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/80 border border-themeGold/30 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-slate-500 shadow-sm"
          >
            <span>📸</span> Your Story in Photos
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold font-serif text-slate-800 leading-tight"
          >
            Every photo holds a{" "}
            <span className="bg-gradient-to-r from-[#e24e93] to-themeGold bg-clip-text text-transparent">
              little universe.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base text-slate-500 font-sans"
          >
            Click any polaroid to open the full photo and read the story behind it.
          </motion.p>

          <div className="h-1 w-16 bg-gradient-to-r from-themeGold to-themePink mx-auto rounded-full mt-2" />
        </div>

        {/* ── Story Spreads ── */}
        <div className="space-y-24 md:space-y-32">
          {CONFIG.photos.map((photo, index) => (
            <StorySpread
              key={photo.id}
              photo={photo}
              index={index}
              onOpen={setSelected}
            />
          ))}
        </div>

        {/* ── Bottom sign-off ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center pt-12"
        >
          <p className="font-cursive text-2xl text-slate-400">
            — and there are a thousand more moments with you worth remembering. 🌸
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox photo={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default PhotoGallery;
