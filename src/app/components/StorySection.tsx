"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function StorySection() {
  return (
    <section id="story" className="min-h-screen flex flex-col md:flex-row">
      {/* Left - Image */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
        className="w-full md:w-1/2 h-[60vh] md:h-auto md:min-h-screen relative"
      >
        <Image
          src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1000&q=80"
          alt="Povestea noastra"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>

      {/* Right - Text */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 md:py-24"
      >
        <p className="font-heading text-sm tracking-[0.3em] uppercase text-gold mb-4">
          Despre noi
        </p>
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-warm-dark mb-8 leading-tight font-light">
          Povestea
          <br />
          Noastra
        </h2>
        <div className="w-16 h-px bg-gold-light mb-8" />
        <div className="space-y-6 text-warm-gray leading-relaxed font-body text-[15px]">
          <p>
            Ne-am cunoscut intr-o seara de vara, cand universul a decis sa ne
            aduca impreuna. Din prima clipa, am simtit ca totul se potriveste
            perfect, ca si cum ne-am fi cautat toata viata.
          </p>
          <p>
            De atunci, am construit impreuna o poveste frumoasa, plina de
            aventuri, rasete si momente de neuitat. Am invatat sa ne sustinem
            reciproc si sa apreciem fiecare clipa petrecuta impreuna.
          </p>
          <p>
            Acum, suntem pregatiti sa facem urmatorul pas si sa ne promitem
            iubirea eterna. Va invitam sa fiti alaturi de noi in aceasta zi
            speciala, care va marca inceputul unui nou capitol in povestea
            noastra.
          </p>
        </div>
        <div className="mt-10">
          <p className="font-script text-2xl text-gold-dark">
            Maria & Stefan
          </p>
        </div>
      </motion.div>
    </section>
  );
}
