"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = {
  fr: [
    {
      name: "Thomas M.",
      rating: 5,
      date: "Mars 2025",
      text: "Meilleur barbier de Lourdes sans hésitation. Le dégradé est parfait, l'ambiance est haut de gamme. Je ne vais nulle part ailleurs.",
      service: "Dégradé",
    },
    {
      name: "Karim B.",
      rating: 5,
      date: "Février 2025",
      text: "Le rasage traditionnel est une véritable expérience. La serviette chaude, le coupe-choux, les produits de qualité… un moment de pur plaisir.",
      service: "Rasage Traditionnel",
    },
    {
      name: "Antoine R.",
      rating: 5,
      date: "Janvier 2025",
      text: "Accueil impeccable, service VIP de qualité. J'ai pris le pack Coupe + Barbe et le résultat était incroyable. À recommander absolument.",
      service: "Coupe + Barbe",
    },
    {
      name: "Lucas D.",
      rating: 5,
      date: "Décembre 2024",
      text: "Salon élégant, barbier très professionnel. Résultat au-delà de mes attentes pour mon dégradé. Je reviens dans 3 semaines !",
      service: "Dégradé",
    },
    {
      name: "Mohammed A.",
      rating: 5,
      date: "Novembre 2024",
      text: "Le VIP Grooming vaut chaque centime. Soin du visage, massage crânien… on ressort transformé. Cadre luxueux et personnel attentionné.",
      service: "VIP Grooming",
    },
    {
      name: "Julien P.",
      rating: 4,
      date: "Octobre 2024",
      text: "Très bon barbier, propre et accueillant. Le rapport qualité-prix est excellent pour Lourdes. Je recommande à tous les gars du coin.",
      service: "Coupe Homme",
    },
  ],
  en: [
    {
      name: "Thomas M.",
      rating: 5,
      date: "March 2025",
      text: "Best barber in Lourdes without hesitation. The fade is perfect, the atmosphere is high-end. I won't go anywhere else.",
      service: "Fade",
    },
    {
      name: "Karim B.",
      rating: 5,
      date: "February 2025",
      text: "The traditional shave is a true experience. The hot towel, the straight razor, the quality products… a moment of pure pleasure.",
      service: "Traditional Shave",
    },
    {
      name: "Antoine R.",
      rating: 5,
      date: "January 2025",
      text: "Impeccable welcome, VIP quality service. I got the Cut + Beard package and the result was incredible. Highly recommended.",
      service: "Cut + Beard",
    },
    {
      name: "Lucas D.",
      rating: 5,
      date: "December 2024",
      text: "Elegant salon, very professional barber. Result beyond my expectations for my fade. I'll be back in 3 weeks!",
      service: "Fade",
    },
    {
      name: "Mohammed A.",
      rating: 5,
      date: "November 2024",
      text: "The VIP Grooming is worth every penny. Facial care, scalp massage… you come out transformed. Luxurious setting and attentive staff.",
      service: "VIP Grooming",
    },
    {
      name: "Julien P.",
      rating: 4,
      date: "October 2024",
      text: "Very good barber, clean and welcoming. Excellent value for money for Lourdes. I recommend it to all the guys in town.",
      service: "Men's Haircut",
    },
  ],
};

const t = {
  fr: { tag: "Avis Clients", title: "Ce Que Disent Nos Clients", sub: "200+ avis vérifiés · Note moyenne 4.9/5" },
  en: { tag: "Reviews", title: "What Our Clients Say", sub: "200+ verified reviews · Average rating 4.9/5" },
};

export default function Reviews({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];
  const list = reviews[lang];

  return (
    <section id="avis" className="section-padding" style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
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

          {/* Overall rating */}
          <div className="inline-flex items-center gap-3 mt-4 glass px-6 py-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-white/60 text-sm">{tx.sub}</span>
          </div>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {list.map((review, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="card-luxury p-6 relative"
            >
              <Quote className="w-8 h-8 text-[#D4AF37]/20 absolute top-4 right-4" />

              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/70 text-sm leading-relaxed mb-6 italic">"{review.text}"</p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div>
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                  <p className="text-white/30 text-xs mt-0.5">{review.date}</p>
                </div>
                <span className="text-[10px] tracking-wider uppercase text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-1">
                  {review.service}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
