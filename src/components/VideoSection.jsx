import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2, Lock } from "lucide-react";
import { CONFIG } from "../config";

const video = CONFIG.videos?.[0] ?? {
  url: CONFIG.videoUrl,
  poster: CONFIG.videoPoster,
};

const SIGNED_VIDEO_URL_ENDPOINT = "/api/video-url";

// ─── Floating sparkle particles around video ─────────────────────────────────
const FloatingOrbs = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[
      { size: 180, top: "5%",  left: "-8%",  color: "rgba(255,214,232,0.35)", delay: 0 },
      { size: 220, top: "60%", left: "88%",  color: "rgba(232,213,255,0.30)", delay: 1.2 },
      { size: 140, top: "80%", left: "5%",   color: "rgba(244,201,93,0.20)",  delay: 2.4 },
      { size: 100, top: "15%", left: "80%",  color: "rgba(255,229,236,0.30)", delay: 0.6 },
    ].map((orb, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full blur-3xl"
        style={{ width: orb.size, height: orb.size, top: orb.top, left: orb.left, background: orb.color }}
        animate={{ scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6 + i, repeat: Infinity, delay: orb.delay, ease: "easeInOut" }}
      />
    ))}

    {/* Sparkle dots */}
    {["✨", "🌸", "💛", "✨", "🌸"].map((s, i) => (
      <motion.span
        key={`sp-${i}`}
        className="absolute text-xl select-none"
        style={{ top: `${10 + i * 18}%`, left: i % 2 === 0 ? `${2 + i}%` : `${88 - i}%` }}
        animate={{ y: [-8, 8, -8], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
      >
        {s}
      </motion.span>
    ))}
  </div>
);

// ─── Custom video controls bar ────────────────────────────────────────────────
const ControlBar = ({ videoEl, isPlaying, isMuted, onPlayToggle, onMuteToggle, onFullscreen }) => {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    if (!videoEl) return;
    const update = () => {
      if (videoEl.duration) {
        setProgress(videoEl.currentTime / videoEl.duration);
        setDuration(videoEl.duration);
      }
    };
    const onMeta = () => setDuration(videoEl.duration || 0);
    videoEl.addEventListener("timeupdate", update);
    videoEl.addEventListener("loadedmetadata", onMeta);
    return () => {
      videoEl.removeEventListener("timeupdate", update);
      videoEl.removeEventListener("loadedmetadata", onMeta);
    };
  }, [videoEl]);

  const seek = (e) => {
    if (!videoEl || !barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    videoEl.currentTime = ratio * videoEl.duration;
  };

  const fmt = (s) => {
    if (!s || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-0 left-0 right-0 px-5 pb-4 pt-10 rounded-b-[28px] bg-gradient-to-t from-black/80 via-black/40 to-transparent"
    >
      {/* Seek bar */}
      <div
        ref={barRef}
        onClick={seek}
        className="relative w-full h-1.5 bg-white/20 rounded-full cursor-pointer group mb-3"
      >
        <motion.div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-themeGold via-themePink to-themeLavender rounded-full"
          style={{ width: `${progress * 100}%` }}
        />
        {/* Scrubber dot */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ left: `calc(${progress * 100}% - 7px)` }}
        />
      </div>

      {/* Buttons row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onPlayToggle}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-all border border-white/20"
          >
            {isPlaying ? <Pause size={16} className="fill-current" /> : <Play size={16} className="fill-current translate-x-0.5" />}
          </button>
          <button
            onClick={onMuteToggle}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-all border border-white/20"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <span className="text-white/60 text-xs font-mono tabular-nums">
            {fmt(progress * duration)} / {fmt(duration)}
          </span>
        </div>

        <button
          onClick={onFullscreen}
          className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-all border border-white/20"
        >
          <Maximize2 size={15} />
        </button>
      </div>
    </motion.div>
  );
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────
export const VideoSection = () => {
  const sectionRef  = useRef(null);
  const videoRef    = useRef(null);
  const wrapperRef  = useRef(null);
  const inView      = useInView(sectionRef, { once: false, margin: "-120px" });

  const [isPlaying, setIsPlaying]   = useState(false);
  const [isMuted,   setIsMuted]     = useState(false);
  const [showCtrl,  setShowCtrl]    = useState(false);
  const [revealed,  setRevealed]    = useState(false);
  const [signedVideoUrl, setSignedVideoUrl] = useState("");
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [videoError, setVideoError] = useState("");
  const hideTimer = useRef(null);
  const signedUrlRequestedRef = useRef(false);

  useEffect(() => {
    if (!inView || signedVideoUrl || signedUrlRequestedRef.current) return;

    const controller = new AbortController();
    signedUrlRequestedRef.current = true;

    const loadSignedVideoUrl = async () => {
      setIsVideoLoading(true);
      setVideoError("");

      try {
        const response = await fetch(SIGNED_VIDEO_URL_ENDPOINT, {
          method: "GET",
          signal: controller.signal,
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Unable to load private video.");
        }

        const data = await response.json();

        if (!data.url) {
          throw new Error("The video URL response was empty.");
        }

        setSignedVideoUrl(data.url);
      } catch (error) {
        if (error.name !== "AbortError") {
          signedUrlRequestedRef.current = false;
          setVideoError("Private video could not be loaded.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsVideoLoading(false);
        }
      }
    };

    loadSignedVideoUrl();

    return () => controller.abort();
  }, [inView, signedVideoUrl]);

  // Auto-pause when scrolled out of view
  useEffect(() => {
    if (!inView && videoRef.current && isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [inView]);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v || !signedVideoUrl) return;

    if (isPlaying) {
      v.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setVideoError("");
      await v.play();
      setIsPlaying(true);
      setRevealed(true);
    } catch {
      setIsPlaying(false);
      setVideoError("The browser could not play this video. Check the R2 CORS settings and file format.");
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const goFullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  };

  const showControls = () => {
    setShowCtrl(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowCtrl(false), 3000);
  };

  return (
    <section
      id="video"
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-b from-[#E8D5FF]/10 via-white to-[#FFE5EC]/20 py-24 px-4 sm:px-6 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      <FloatingOrbs />

      <div className="max-w-4xl w-full space-y-10 z-10">

        {/* ── Header ── */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/70 border border-themeGold/30 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-slate-500 shadow-sm"
          >
            <span>🎬</span> A Little Memory
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold font-serif text-slate-800 leading-snug"
          >
            Made just for{" "}
            <span className="bg-gradient-to-r from-[#e24e93] to-themeGold bg-clip-text text-transparent">
              you ✨
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-sans text-sm md:text-base"
          >
            Press play. Turn the volume up. This one's yours.
          </motion.p>
        </div>

        {/* ── Cinematic Video Frame ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 55, damping: 14 }}
          className="relative mx-auto"
          style={{ maxWidth: 480 }}
        >
          {/* Glow ring behind the card */}
          <div
            className="absolute -inset-3 rounded-[36px] blur-2xl opacity-60 pointer-events-none"
            style={{ background: "linear-gradient(135deg,#FFD6E8,#F4C95D,#E8D5FF)" }}
          />

          {/* Video card */}
          <div
            ref={wrapperRef}
            className="relative rounded-[28px] overflow-hidden shadow-2xl border-4 border-white bg-black"
            onMouseMove={showControls}
            onTouchStart={showControls}
          >
            {/* Aspect ratio shell */}
            <div className="relative aspect-[9/16]">
              {signedVideoUrl ? (
                <video
                  key={signedVideoUrl}
                  ref={videoRef}
                  src={signedVideoUrl}
                  poster={video.poster}
                  className="w-full h-full object-contain bg-black"
                  playsInline
                  preload="auto"
                  controlsList="nodownload"
                  disablePictureInPicture
                  onContextMenu={(event) => event.preventDefault()}
                  onLoadedMetadata={() => setVideoError("")}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => {
                    setIsPlaying(false);
                    setVideoError("Private video could not be loaded from R2. Check CORS and that surprise.mp4 exists.");
                  }}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 bg-slate-950 px-8 text-center text-white">
                  <Lock className="h-10 w-10 text-themeGold" />
                  <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
                    {isVideoLoading ? "Loading private video" : "Private video unavailable"}
                  </p>
                  <p className="text-sm leading-6 text-white/70">
                    {videoError || "Preparing a temporary secure video link."}
                  </p>
                </div>
              )}

              {/* Centre play overlay — shows when paused */}
              <AnimatePresence>
                {signedVideoUrl && !isPlaying && (
                  <motion.div
                    key="play-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/30 backdrop-blur-[1px] cursor-pointer"
                    onClick={togglePlay}
                  >
                    {/* Pulsing ring */}
                    <motion.div
                      animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute w-28 h-28 rounded-full border-2 border-white/40"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative w-20 h-20 rounded-full bg-white/20 border-2 border-white/50 backdrop-blur-md flex items-center justify-center shadow-2xl"
                    >
                      <Play size={32} className="text-white fill-white translate-x-0.5" />
                    </motion.button>

                    {!revealed && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-white/80 text-sm font-medium font-sans"
                      >
                        Tap to play 🎬
                      </motion.p>
                    )}

                    {videoError && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-xs px-4 text-center text-xs font-medium leading-5 text-red-100"
                      >
                        {videoError}
                      </motion.p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Custom controls — fade in on hover/touch */}
              <AnimatePresence>
                {signedVideoUrl && (showCtrl || isPlaying) && (
                  <ControlBar
                    videoEl={videoRef.current}
                    isPlaying={isPlaying}
                    isMuted={isMuted}
                    onPlayToggle={togglePlay}
                    onMuteToggle={toggleMute}
                    onFullscreen={goFullscreen}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* ── Bottom message ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="font-cursive text-xl text-slate-400">
            — every second of this was made thinking of you 🌸
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
