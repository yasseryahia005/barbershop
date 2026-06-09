"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80&auto=format&fit=crop",
    alt: "Coupe dégradé homme Lourdes",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80&auto=format&fit=crop",
    alt: "Taille de barbe Lourdes",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80&auto=format&fit=crop",
    alt: "Rasage traditionnel coupe-choux",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80&auto=format&fit=crop",
    alt: "Barbier professionnel Lourdes",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?w=600&q=80&auto=format&fit=crop",
    alt: "Coupe homme tendance",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&auto=format&fit=crop",
    alt: "Soin visage premium",
    span: "",
  },
];

const t = {
  fr: { tag: "Notre Galerie", title: "Le Résultat Parle", sub: "Chaque coupe, une signature." },
  en: { tag: "Our Gallery", title: "Results Speak", sub: "Every cut, a signature." },
};

export default function Gallery({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="galerie" className="section-padding" style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 100%)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase mb-4">{tx.tag}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            {tx.title}
          </h2>
          <div className="divider-gold" />
          <p className="text-white/50 mt-4">{tx.sub}</p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`relative overflow-hidden cursor-pointer group ${img.span}`}
              onClick={() => setSelected(i)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/50 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 w-10 h-10 border border-[#D4AF37] flex items-center justify-center">
                  <span className="text-[#D4AF37] text-xl">+</span>
                </div>
              </div>
              {/* Gold corner */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/60 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0a0a0a]/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div className="relative max-w-3xl w-full h-[70vh]">
              <Image
                src={images[selected].src.replace("w=600", "w=1200")}
                alt={images[selected].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <button className="absolute top-6 right-6 text-white/60 hover:text-[#D4AF37] text-3xl transition-colors" onClick={() => setSelected(null)}>
              ×
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
