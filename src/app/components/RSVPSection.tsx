"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Heart } from "lucide-react";

export default function RSVPSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "1",
    attendance: "",
    dietary: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        guests: "1",
        attendance: "",
        dietary: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <section id="rsvp" className="py-24 md:py-32 px-6 bg-cream-dark/50">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-gold mb-4">
            Vei fi alaturi de noi?
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-warm-dark mb-6 font-light">
            Confirma Prezenta
          </h2>
          <div className="w-16 h-px bg-gold-light mx-auto mb-8" />
          <p className="text-warm-gray leading-relaxed max-w-lg mx-auto mb-10 text-[15px]">
            Va rugam sa confirmati prezenta pana la data de 15 Iulie 2026.
            Prezenta voastra inseamna enorm pentru noi si ne-ar bucura sa
            sarbatorim impreuna aceasta zi speciala.
          </p>

          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold-dark text-white font-heading tracking-[0.15em] uppercase text-sm rounded-full hover:bg-gold transition-colors duration-300 shadow-lg shadow-gold-dark/20 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Raspunde Invitatiei
          </button>
        </motion.div>
      </div>

      {/* Dialog */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-warm-dark/50 backdrop-blur-sm z-50"
            />

            {/* Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-y-auto max-h-[90vh]"
            >
              {submitted ? (
                <div className="p-8 md:p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-16 h-16 rounded-full bg-gold-light/30 flex items-center justify-center mx-auto mb-6"
                  >
                    <Heart className="w-8 h-8 text-gold-dark" />
                  </motion.div>
                  <h3 className="font-heading text-2xl text-warm-dark mb-3">
                    Multumim!
                  </h3>
                  <p className="text-warm-gray">
                    Raspunsul tau a fost inregistrat cu succes.
                  </p>
                </div>
              ) : (
                <div className="p-6 md:p-8">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="font-heading text-2xl text-warm-dark">
                        Raspuns Invitatie
                      </h3>
                      <p className="text-warm-gray text-sm mt-1">
                        Completeaza formularul de mai jos
                      </p>
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-warm-gray hover:text-warm-dark transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-heading tracking-[0.15em] uppercase text-warm-gray mb-2">
                        Nume complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg border border-gold-light/40 bg-cream/50 text-warm-dark placeholder:text-warm-light focus:outline-none focus:border-gold transition-colors text-sm"
                        placeholder="Numele si prenumele"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-heading tracking-[0.15em] uppercase text-warm-gray mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg border border-gold-light/40 bg-cream/50 text-warm-dark placeholder:text-warm-light focus:outline-none focus:border-gold transition-colors text-sm"
                        placeholder="adresa@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-heading tracking-[0.15em] uppercase text-warm-gray mb-2">
                          Numar persoane *
                        </label>
                        <select
                          required
                          value={formData.guests}
                          onChange={(e) =>
                            setFormData({ ...formData, guests: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-lg border border-gold-light/40 bg-cream/50 text-warm-dark focus:outline-none focus:border-gold transition-colors text-sm"
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "persoana" : "persoane"}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-heading tracking-[0.15em] uppercase text-warm-gray mb-2">
                          Confirmare *
                        </label>
                        <select
                          required
                          value={formData.attendance}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              attendance: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-lg border border-gold-light/40 bg-cream/50 text-warm-dark focus:outline-none focus:border-gold transition-colors text-sm"
                        >
                          <option value="">Selecteaza</option>
                          <option value="yes">Da, vom fi prezenti</option>
                          <option value="no">Nu putem participa</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-heading tracking-[0.15em] uppercase text-warm-gray mb-2">
                        Restrictii alimentare
                      </label>
                      <input
                        type="text"
                        value={formData.dietary}
                        onChange={(e) =>
                          setFormData({ ...formData, dietary: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg border border-gold-light/40 bg-cream/50 text-warm-dark placeholder:text-warm-light focus:outline-none focus:border-gold transition-colors text-sm"
                        placeholder="Alergii, vegetarian, etc."
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-heading tracking-[0.15em] uppercase text-warm-gray mb-2">
                        Mesaj pentru miri
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border border-gold-light/40 bg-cream/50 text-warm-dark placeholder:text-warm-light focus:outline-none focus:border-gold transition-colors text-sm resize-none"
                        placeholder="Un mesaj frumos pentru noi..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gold-dark text-white font-heading tracking-[0.15em] uppercase text-sm rounded-lg hover:bg-gold transition-colors duration-300 cursor-pointer"
                    >
                      Trimite Raspunsul
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
