"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
      {/* Decorative top */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center mb-6"
      >
        <p className="font-heading text-sm tracking-[0.3em] uppercase text-warm-gray mb-3">
          Va invitam la nunta noastra
        </p>
        <div className="w-16 h-px bg-gold-light mx-auto" />
      </motion.div>

      {/* Names */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="font-script text-6xl md:text-8xl lg:text-9xl text-warm-dark text-center leading-tight"
      >
        Maria & Stefan
      </motion.h1>

      {/* Date */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-6 text-center"
      >
        <div className="separator max-w-xs mx-auto">
          <span className="font-heading text-sm tracking-[0.3em] uppercase text-gold-dark whitespace-nowrap">
            15 August 2026
          </span>
        </div>
      </motion.div>

      {/* B&W Couple Photo */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="mt-14 relative"
      >
        <div className="relative w-64 h-80 md:w-72 md:h-96 lg:w-80 lg:h-[28rem] overflow-hidden rounded-t-full border-[3px] border-gold-light/40 shadow-xl shadow-warm-dark/5">
          <Image
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
            alt="Maria & Stefan"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            priority
            sizes="(max-width: 768px) 256px, (max-width: 1024px) 288px, 320px"
          />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-gold-light/60 rounded-full flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2 bg-gold rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
