"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const weddingDate = new Date("2026-02-04T09:00:00+05:30").getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center gap-6 sm:gap-10">
        {["Days", "Hours", "Minutes", "Seconds"].map((label) => (
          <div key={label} className="text-center">
            <div className="w-16 sm:w-20 h-16 sm:h-20 bg-white/20 rounded-xl backdrop-blur-sm" />
            <p className="mt-3 font-body text-sm text-sage-600 tracking-wide">{label}</p>
          </div>
        ))}
      </div>
    );
  }

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-4 sm:gap-8">
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.label}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="relative group">
            {/* Decorative frame */}
            <div className="absolute -inset-1 bg-gradient-to-br from-gold-300 via-gold-400 to-gold-300 rounded-xl opacity-60 blur-sm group-hover:opacity-80 transition-opacity" />
            
            <div className="relative w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-gold-200">
              <motion.span
                key={unit.value}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display text-2xl sm:text-3xl text-sage-700 font-semibold"
              >
                {unit.value.toString().padStart(2, "0")}
              </motion.span>
            </div>
          </div>
          <p className="mt-3 font-body text-sm text-sage-600 tracking-wide">{unit.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
