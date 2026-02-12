"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function calculateTimeLeft() {
  const wedding = new Date("2026-08-15T14:00:00").getTime();
  const now = new Date().getTime();
  const diff = wedding - now;

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

const units = [
  { key: "days", label: "Zile" },
  { key: "hours", label: "Ore" },
  { key: "minutes", label: "Minute" },
  { key: "seconds", label: "Secunde" },
] as const;

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="countdown"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=80')`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#2a231c]/65" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-heading text-sm tracking-[0.3em] uppercase text-gold-light mb-4"
        >
          Numaratoare inversa
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-script text-4xl md:text-6xl text-white mb-16"
        >
          Ne casatorim in
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center justify-center gap-3 md:gap-6"
        >
          {units.map((unit, index) => (
            <div key={unit.key} className="flex items-center gap-3 md:gap-6">
              <div className="text-center">
                <div className="w-18 h-18 md:w-28 md:h-28 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-3">
                  <span className="font-heading text-3xl md:text-5xl text-white font-light">
                    {mounted
                      ? String(timeLeft[unit.key]).padStart(2, "0")
                      : "--"}
                  </span>
                </div>
                <p className="font-heading text-[10px] md:text-xs tracking-[0.2em] uppercase text-gold-light">
                  {unit.label}
                </p>
              </div>
              {index < units.length - 1 && (
                <span className="font-heading text-xl md:text-3xl text-white/30 -mt-8">
                  :
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
