"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Award, Users, Clock, Star } from "lucide-react";

const t = {
  fr: {
    tag: "Notre Histoire",
    title: "L'Élégance au Service de l'Homme",
    p1: "Né d'une passion pour l'art du rasage traditionnel, Barber Shop Lourdes s'est imposé comme la référence du grooming masculin dans les Hautes-Pyrénées. Fondé par des artisans barbiers certifiés, notre salon allie savoir-faire ancestral et techniques contemporaines.",
    p2: "Chaque coupe, chaque rasage est une œuvre. Nous utilisons les meilleures lames, les brosses en blaireau les plus fines et les produits premium pour offrir une expérience sensorielle incomparable.",
    stats: [
      { value: "500+", label: "Clients satisfaits" },
      { value: "10+", label: "Années d'expérience" },
      { value: "15+", label: "Services premium" },
      { value: "4.9★", label: "Note moyenne" },
    ],
    values: [
      { icon: Award, title: "Excellence", desc: "Certification professionnelle et formation continue" },
      { icon: Users, title: "Sur-mesure", desc: "Chaque client reçoit une attention personnalisée" },
      { icon: Clock, title: "Ponctualité", desc: "Réservation en ligne, zéro attente inutile" },
      { icon: Star, title: "Prestige", desc: "Produits haut de gamme, ambiance de luxe" },
    ],
  },
  en: {
    tag: "Our Story",
    title: "Elegance in the Service of Men",
    p1: "Born from a passion for traditional barbering, Barber Shop Lourdes has become the reference for men's grooming in the Hautes-Pyrénées. Founded by certified master barbers, our salon blends ancestral know-how with contemporary techniques.",
    p2: "Every cut, every shave is a masterpiece. We use the finest blades, premium badger brushes, and top-shelf products to deliver an unmatched sensory experience.",
    stats: [
      { value: "500+", label: "Happy clients" },
      { value: "10+", label: "Years of experience" },
      { value: "15+", label: "Premium services" },
      { value: "4.9★", label: "Average rating" },
    ],
    values: [
      { icon: Award, title: "Excellence", desc: "Professional certification and continuous training" },
      { icon: Users, title: "Bespoke", desc: "Each client receives personalized attention" },
      { icon: Clock, title: "Punctuality", desc: "Online booking, zero unnecessary waiting" },
      { icon: Star, title: "Prestige", desc: "Premium products, luxury ambiance" },
    ],
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function About({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];

  return (
    <section id="about" className="section-padding" style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-20"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase mb-4">{tx.tag}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            {tx.title}
          </h2>
          <div className="divider-gold" />
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=85&auto=format&fit=crop"
                alt="Barbier expert Lourdes"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(10,10,10,0.6))" }} />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#D4AF37]/20 pointer-events-none" />
            {/* Stats badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-6 glass-dark p-6 text-center"
            >
              <p className="text-[#D4AF37] text-4xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>10+</p>
              <p className="text-white/60 text-sm tracking-wider uppercase mt-1">{lang === "fr" ? "Ans d'expérience" : "Years of experience"}</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-white/70 text-lg leading-relaxed">{tx.p1}</p>
            <p className="text-white/70 text-lg leading-relaxed">{tx.p2}</p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {tx.values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-luxury p-4"
                >
                  <v.icon className="w-5 h-5 text-[#D4AF37] mb-2" />
                  <p className="text-white font-semibold text-sm mb-1">{v.title}</p>
                  <p className="text-white/50 text-xs leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {tx.stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center glass p-6">
              <p className="text-[#D4AF37] text-4xl font-bold mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                {s.value}
              </p>
              <p className="text-white/50 text-xs tracking-wider uppercase">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
