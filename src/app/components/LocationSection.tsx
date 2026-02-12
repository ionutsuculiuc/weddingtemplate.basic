"use client";

import { motion } from "framer-motion";
import { MapPin, Shirt, Heart, Utensils } from "lucide-react";

const locations = [
  {
    name: "Biserica Sf. Gheorghe",
    type: "Cununia Religioasa",
    time: "14:00",
    address: "Str. Mihai Viteazul, Nr. 12, Bucuresti",
    mapQuery: "Biserica+Sf+Gheorghe+Bucuresti",
  },
  {
    name: "Primaria Sectorului 1",
    type: "Cununia Civila",
    time: "16:00",
    address: "Bd. Banu Manta, Nr. 9, Bucuresti",
    mapQuery: "Primaria+Sectorului+1+Bucuresti",
  },
  {
    name: "Domeniul Manasia",
    type: "Petrecerea",
    time: "19:00",
    address: "Sat Manasia, Jud. Ialomita",
    mapQuery: "Domeniul+Manasia",
  },
];

const recommendations = [
  {
    icon: Shirt,
    title: "Cod Vestimentar",
    description:
      "Tinuta eleganta. Domnii sunt rugati sa poarte costum, iar doamnele rochie eleganta.",
  },
  {
    icon: Utensils,
    title: "Meniul",
    description:
      "Va fi servit un meniu complet. Daca aveti restrictii alimentare, va rugam sa ne anuntati.",
  },
  {
    icon: Heart,
    title: "Confort & Stare de Bine",
    description:
      "Ceremonia va avea loc in aer liber. Va recomandam incaltaminte comoda pentru gradina.",
  },
];

export default function LocationSection() {
  return (
    <section id="locations" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-gold mb-4">
            Unde ne gasiti
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-warm-dark mb-4 font-light">
            Locatii
          </h2>
          <div className="w-16 h-px bg-gold-light mx-auto" />
        </motion.div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl overflow-hidden shadow-lg mb-12 border border-gold-light/30"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d91158.26428913782!2d26.03226485!3d44.4267674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f93abf3cad4f%3A0xac0632e37c9ca628!2sBucharest%2C%20Romania!5e0!3m2!1sen!2s!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Locatii nunta"
          />
        </motion.div>

        {/* Location cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gold-light/20 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-11 h-11 rounded-full bg-cream flex items-center justify-center flex-shrink-0 border border-gold-light/30">
                  <MapPin className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs font-heading tracking-[0.2em] uppercase text-gold mb-1">
                    {location.type}
                  </p>
                  <h3 className="font-heading text-xl text-warm-dark mb-1">
                    {location.name}
                  </h3>
                  <p className="text-warm-gray text-sm mb-1">
                    {location.address}
                  </p>
                  <p className="text-gold-dark text-sm font-heading mb-3">
                    {location.time}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${location.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-heading tracking-[0.15em] uppercase text-gold-dark hover:text-gold transition-colors border-b border-gold-light/50 hover:border-gold pb-0.5"
                  >
                    Vezi pe harta
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-gold mb-4">
            Informatii utile
          </p>
          <h3 className="font-heading text-3xl md:text-4xl text-warm-dark mb-4 font-light">
            Recomandari
          </h3>
          <div className="w-16 h-px bg-gold-light mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {recommendations.map((rec, index) => (
            <motion.div
              key={rec.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-full bg-cream-dark border border-gold-light/30 flex items-center justify-center mx-auto mb-5">
                <rec.icon className="w-6 h-6 text-gold-dark" />
              </div>
              <h4 className="font-heading text-lg text-warm-dark mb-3">
                {rec.title}
              </h4>
              <p className="text-warm-gray text-sm leading-relaxed">
                {rec.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
