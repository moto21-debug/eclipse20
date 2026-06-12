import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CursorGlow = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // Tighter spring so it feels snappy and always follows closely
  const springConfig = { damping: 28, stiffness: 500, mass: 0.3 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const detectDevice = () => {
      // Only hide on pure touch-only devices — show on all desktops/laptops
      const isTouchOnly =
        navigator.maxTouchPoints > 1 &&
        window.matchMedia("(max-width: 768px)").matches;
      setIsMobile(isTouchOnly);
    };

    detectDevice();
    window.addEventListener("resize", detectDevice);

    const handleMouseMove = (e) => {
      // Move BOTH layers to exact pointer position (offsets applied in style)
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.tagName === "INPUT" ||
        target.tagName === "VIDEO" ||
        target.classList.contains("cursor-pointer") ||
        target.classList.contains("cursor-zoom-in");
      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);

    // Hide native cursor on desktop
    if (!isMobile) {
      document.body.style.cursor = "none";
    }

    return () => {
      window.removeEventListener("resize", detectDevice);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      document.body.style.cursor = "";
    };
  }, [isMobile, isVisible, cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer glow ring — lags slightly behind for trail effect */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          // Always above every section, modal, and overlay
          zIndex: 999999,
          width: isHovered ? 52 : 36,
          height: isHovered ? 52 : 36,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          boxShadow: isHovered
            ? "0 0 0 2px #F4C95D, 0 0 22px 6px rgba(244,201,93,0.55)"
            : "0 0 0 1.5px rgba(244,201,93,0.8), 0 0 14px 3px rgba(244,201,93,0.35)",
          backgroundColor: isHovered
            ? "rgba(255,214,232,0.25)"
            : "rgba(255,255,255,0.08)",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 22, opacity: { duration: 0.2 } }}
      />

      {/* Inner solid dot — snaps directly to cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 999999,
          width: isHovered ? 7 : 9,
          height: isHovered ? 7 : 9,
          backgroundColor: isHovered ? "#e24e93" : "#F4C95D",
          boxShadow: isHovered
            ? "0 0 8px 3px rgba(226,78,147,0.7)"
            : "0 0 8px 3px rgba(244,201,93,0.8)",
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};

export default CursorGlow;
