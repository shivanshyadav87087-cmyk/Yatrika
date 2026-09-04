import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Organic Rose Petal SVG Icon
const RosePetalSVG = ({ fill = "#f43f5e", style }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
    <path
      d="M16 2C9.5 2 4 7.5 4 14.5C4 21.5 10.5 28.5 16 30C21.5 28.5 28 21.5 28 14.5C28 7.5 22.5 2 16 2Z"
      fill={fill}
      fillOpacity="0.88"
    />
    <path
      d="M16 2C12.5 8.5 11 15.5 16 30"
      stroke="#ffffff"
      strokeWidth="1"
      strokeOpacity="0.45"
    />
  </svg>
);

export default function RosePetalsOverlay({ showPetals = true, slowMode = false }) {
  // Mobile check to drastically reduce DOM elements and prevent lagging on mobile devices
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const count = isMobile ? 8 : 25;

  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 12 + (i * 7) % 9) % 94}%`,
      duration: (slowMode ? 14 : 8) + (i % 5) * 1.5,
      delay: (i % 5) * 0.8,
      size: isMobile ? (14 + (i % 3) * 5) : (16 + (i % 5) * 7),
      color: i % 4 === 0 ? '#f43f5e' : i % 4 === 1 ? '#e11d48' : i % 4 === 2 ? '#fb7185' : '#fda4af',
      sway: (i % 2 === 0 ? 1 : -1) * (15 + (i % 3) * 8),
      zIndex: i % 2 === 0 ? 20 : 5,
      opacity: i % 2 === 0 ? 0.9 : 0.65
    }));
  }, [slowMode, count, isMobile]);

  return (
    <AnimatePresence>
      {showPetals && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 pointer-events-none overflow-hidden"
        >
          {petals.map((petal) => (
            <motion.div
              key={petal.id}
              initial={{ y: -60, x: 0, rotate: 0, opacity: 0 }}
              animate={{
                y: ['-5vh', '108vh'],
                x: [0, petal.sway, -petal.sway, 0],
                rotate: [0, 180, 360],
                rotateY: [0, 180, 360],
                opacity: [0, petal.opacity, petal.opacity, 0]
              }}
              transition={{
                duration: petal.duration,
                repeat: Infinity,
                delay: petal.delay,
                ease: "easeInOut"
              }}
              style={{ 
                left: petal.left, 
                position: 'fixed', 
                top: 0, 
                zIndex: petal.zIndex,
                width: `${petal.size}px`,
                height: `${petal.size}px`,
                willChange: 'transform, opacity'
              }}
              className={isMobile ? "" : "drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]"}
            >
              <RosePetalSVG fill={petal.color} style={{ width: '100%', height: '100%' }} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
