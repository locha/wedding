"use client";

import { motion } from "framer-motion";

// Floating rose petals
export function FloatingPetals() {
  const petals = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 12 + Math.random() * 8,
    size: 6 + Math.random() * 10,
    color: Math.random() > 0.5 ? "#f8b8c2" : "#fcd9de",
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            width: petal.size,
            height: petal.size * 0.7,
            background: petal.color,
            borderRadius: "50% 0 50% 50%",
            transform: "rotate(45deg)",
          }}
          initial={{ y: -20, opacity: 0, rotate: 45 }}
          animate={{
            y: ["0vh", "100vh"],
            opacity: [0, 0.8, 0.8, 0],
            rotate: [45, 90, 45, 90],
            x: [0, Math.sin(petal.id) * 30, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

// Floral vine decoration
export function FloralVine({ className = "", side = "left" }: { className?: string; side?: "left" | "right" }) {
  return (
    <motion.div
      className={`${className} ${side === "right" ? "scale-x-[-1]" : ""}`}
      initial={{ opacity: 0, x: side === "left" ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <svg viewBox="0 0 100 300" className="w-full h-full">
        {/* Main vine */}
        <path
          d="M50 0 Q30 50 50 100 Q70 150 50 200 Q30 250 50 300"
          stroke="#a8c49a"
          strokeWidth="2"
          fill="none"
        />
        {/* Leaves */}
        {[30, 80, 130, 180, 230].map((y, i) => (
          <g key={i}>
            <ellipse
              cx={i % 2 === 0 ? 35 : 65}
              cy={y}
              rx="12"
              ry="8"
              fill="#a8c49a"
              opacity="0.6"
              transform={`rotate(${i % 2 === 0 ? -30 : 30} ${i % 2 === 0 ? 35 : 65} ${y})`}
            />
          </g>
        ))}
        {/* Flowers */}
        {[60, 160, 260].map((y, i) => (
          <g key={`flower-${i}`}>
            <circle cx={i % 2 === 0 ? 30 : 70} cy={y} r="8" fill="#f8b8c2" opacity="0.8" />
            <circle cx={i % 2 === 0 ? 30 : 70} cy={y} r="4" fill="#fcd9de" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

// Rose garland
export function RoseGarland({ className = "" }: { className?: string }) {
  const roses = [
    { color: "#f8b8c2", size: 1 },
    { color: "#fcd9de", size: 0.8 },
    { color: "#f4a9b9", size: 1 },
    { color: "#fcd9de", size: 0.7 },
    { color: "#f8b8c2", size: 1 },
    { color: "#fcd9de", size: 0.8 },
    { color: "#f4a9b9", size: 0.9 },
    { color: "#fcd9de", size: 0.7 },
    { color: "#f8b8c2", size: 1 },
  ];

  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {roses.map((rose, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          className="relative"
          style={{
            transform: `translateY(${Math.sin(i * 0.7) * 6}px)`,
          }}
        >
          <div
            className="rounded-full shadow-sm"
            style={{
              width: `${rose.size * 20}px`,
              height: `${rose.size * 20}px`,
              background: `radial-gradient(circle at 30% 30%, ${rose.color}, #ec7993)`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

// Peacock illustration
export function Peacock({ className = "", facing = "right" }: { className?: string; facing?: "left" | "right" }) {
  return (
    <motion.div
      className={`${className} ${facing === "left" ? "scale-x-[-1]" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <svg viewBox="0 0 80 100" className="w-full h-full">
        {/* Body */}
        <ellipse cx="40" cy="75" rx="12" ry="18" fill="#1e6b5c" />
        {/* Neck */}
        <path d="M40 60 Q35 45 40 35" stroke="#1e6b5c" strokeWidth="8" fill="none" />
        {/* Head */}
        <circle cx="40" cy="30" r="8" fill="#1e6b5c" />
        {/* Beak */}
        <path d="M48 30 L55 28 L48 32 Z" fill="#d4a017" />
        {/* Crown */}
        <g>
          <line x1="38" y1="22" x2="36" y2="15" stroke="#1e6b5c" strokeWidth="1.5" />
          <line x1="40" y1="22" x2="40" y2="14" stroke="#1e6b5c" strokeWidth="1.5" />
          <line x1="42" y1="22" x2="44" y2="15" stroke="#1e6b5c" strokeWidth="1.5" />
          <circle cx="36" cy="14" r="2" fill="#d4a017" />
          <circle cx="40" cy="13" r="2" fill="#d4a017" />
          <circle cx="44" cy="14" r="2" fill="#d4a017" />
        </g>
        {/* Tail feathers (simplified) */}
        {[-25, -15, -5, 5, 15, 25].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 40 75)`}>
            <ellipse cx="40" cy="35" rx="4" ry="25" fill="#2d8b7a" opacity="0.8" />
            <circle cx="40" cy="18" r="5" fill="#1e3a5f" />
            <circle cx="40" cy="18" r="3" fill="#d4a017" />
          </g>
        ))}
        {/* Eye */}
        <circle cx="43" cy="29" r="2" fill="white" />
        <circle cx="43" cy="29" r="1" fill="black" />
      </svg>
    </motion.div>
  );
}

// Ornate divider
export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-sage-300 to-gold-400" />
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-gold-500 text-lg"
      >
        ❧
      </motion.div>
      <div className="w-2 h-2 rounded-full bg-rose-400" />
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className="text-gold-500 text-lg transform scale-x-[-1]"
      >
        ❧
      </motion.div>
      <div className="flex-1 h-px bg-gradient-to-r from-gold-400 via-sage-300 to-transparent" />
    </div>
  );
}
