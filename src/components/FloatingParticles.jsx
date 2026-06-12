import React, { useMemo } from "react";
import { motion } from "framer-motion";

const PARTICLE_TYPES = ["🌸", "✨", "❤️", "🦋", "💛"];

export const FloatingParticles = () => {
  // Generate a stable array of particles with random configurations
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => {
      const type = PARTICLE_TYPES[i % PARTICLE_TYPES.length];
      const startX = Math.random() * 100; // start X percent
      const size = 16 + Math.random() * 24; // font size
      const duration = 12 + Math.random() * 18; // duration in seconds
      const delay = Math.random() * -30; // negative delay to make them appear instantly scattered
      const scale = 0.5 + Math.random() * 0.8;
      const swayAmplitude = 30 + Math.random() * 50; // sway width in pixels

      return {
        id: i,
        type,
        startX,
        size,
        duration,
        delay,
        scale,
        swayAmplitude,
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.startX}%`,
            bottom: "-5%",
            fontSize: `${p.size}px`,
            opacity: 0,
          }}
          animate={{
            y: [0, -1100], // float upwards out of screen
            x: [0, p.swayAmplitude, -p.swayAmplitude, 0], // sway left and right
            rotate: [0, 45, -45, 360],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {p.type}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingParticles;
