"use client";

import { motion } from "framer-motion";
import { Church, Landmark, Wine, PartyPopper } from "lucide-react";

const events = [
  {
    icon: Church,
    time: "14:00",
    title: "Cununia Religioasa",
    venue: "Biserica Sf. Gheorghe",
    address: "Str. Mihai Viteazul, Nr. 12",
  },
  {
    icon: Landmark,
    time: "16:00",
    title: "Cununia Civila",
    venue: "Primaria Sectorului 1",
    address: "Bd. Banu Manta, Nr. 9",
  },
  {
    icon: Wine,
    time: "19:00",
    title: "Petrecerea",
    venue: "Domeniul Manasia",
    address: "Sat Manasia, Jud. Ialomita",
  },
  {
    icon: PartyPopper,
    time: "23:00",
    title: "Dansul Mirilor",
    venue: "Domeniul Manasia",
    address: "Sala Mare de Banchet",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-gold mb-4">
            Programul zilei
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-warm-dark mb-4 font-light">
            Evenimente
          </h2>
          <div className="w-16 h-px bg-gold-light mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - desktop only */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gold-light/40 hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } md:mb-20 last:md:mb-0`}
              >
                {/* Content */}
                <div
                  className={`w-full md:w-5/12 ${
                    index % 2 === 0
                      ? "md:text-right md:pr-12"
                      : "md:text-left md:pl-12"
                  } text-center`}
                >
                  <p className="font-heading text-2xl text-gold-dark mb-1">
                    {event.time}
                  </p>
                  <h3 className="font-heading text-xl md:text-2xl text-warm-dark mb-2">
                    {event.title}
                  </h3>
                  <p className="text-warm-gray text-sm">{event.venue}</p>
                  <p className="text-warm-light text-xs mt-1">
                    {event.address}
                  </p>
                </div>

                {/* Center icon */}
                <div className="w-full md:w-2/12 flex justify-center relative z-10">
                  <div className="w-14 h-14 rounded-full bg-cream border-2 border-gold-light flex items-center justify-center shadow-sm">
                    <event.icon className="w-5 h-5 text-gold-dark" />
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
