"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, Star } from "lucide-react";

const t = {
  fr: {
    tagline: "L'Art du Barbier",
    headline: "Votre Barber Premium",
    headlineSub: "à Lourdes",
    desc: "Expertise, précision et style — une expérience de grooming masculine d'exception au cœur des Pyrénées.",
    cta: "Réserver Maintenant",
    ctaSub: "Voir Nos Services",
    badge: "Barbier Premium · Lourdes",
    reviews: "4.9/5 • 200+ avis clients",
  },
  en: {
    tagline: "The Art of Barbering",
    headline: "Your Premium Barber",
    headlineSub: "in Lourdes",
    desc: "Expertise, precision and style — an exceptional male grooming experience in the heart of the Pyrenees.",
    cta: "Book Now",
    ctaSub: "Our Services",
    badge: "Premium Barber · Lourdes",
    reviews: "4.9/5 • 200+ reviews",
  },
};

export default function Hero({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1920&q=85&auto=format&fit=crop"
          alt="Barber Shop Lourdes – Premium Interior"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.75) 50%, rgba(10,10,10,0.88) 100%)" }} />
        {/* Gold accent line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />
      </div>

      {/* Decorative corner accents */}
      <div className="absolute top-24 left-8 md:left-16 w-20 h-20 border-l border-t border-[#D4AF37]/30 z-10" />
      <div className="absolute bottom-16 right-8 md:right-16 w-20 h-20 border-r border-b border-[#D4AF37]/30 z-10" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="h-px w-12 bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase font-medium">{tx.badge}</span>
          <div className="h-px w-12 bg-[#D4AF37]" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/50 text-sm tracking-[0.4em] uppercase mb-4"
        >
          {tx.tagline}
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-bold leading-none mb-2"
          style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          <span className="text-white">{tx.headline}</span>
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="font-bold leading-none mb-8"
          style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          <span className="gold-text">{tx.headlineSub}</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          {tx.desc}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button onClick={() => handleScroll("#reservation")} className="btn-primary">
            {tx.cta}
          </button>
          <button onClick={() => handleScroll("#services")} className="btn-outline">
            {tx.ctaSub}
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex items-center justify-center gap-2"
        >
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            ))}
          </div>
          <span className="text-white/50 text-sm">{tx.reviews}</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => handleScroll("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-[#D4AF37] transition-colors"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
