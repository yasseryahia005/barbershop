"use client";

import { motion, Variants } from "framer-motion";
import { Scissors, Sparkles, Crown, Shield, Star, Zap, LucideIcon } from "lucide-react";

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  price: string;
  duration: string;
  popular?: boolean;
  vip?: boolean;
}

interface ServiceCategory {
  title: string;
  description: string;
  requiresAppointment: boolean;
  items: ServiceItem[];
}

const serviceCategories: Record<"fr" | "en", ServiceCategory[]> = {
  fr: [
    {
      title: "Avec Rendez-vous",
      description: "Réservez votre créneau pour une expérience premium sans attente.",
      requiresAppointment: true,
      items: [
        {
          icon: Scissors,
          title: "Coupe Homme",
          desc: "Coupe classique adaptée à votre morphologie avec finitions impeccables.",
          price: "25€",
          duration: "30 min",
        },
        {
          icon: Shield,
          title: "Barbe",
          desc: "Sculptage et définition des contours pour une barbe parfaitement taillée.",
          price: "15€",
          duration: "25 min",
        },
        {
          icon: Zap,
          title: "Coupe + Barbe",
          desc: "Le duo parfait. Coupe homme et taille de barbe en une seule session.",
          price: "30€",
          duration: "60 min",
          popular: true,
        },
      ],
    },
    {
      title: "Sans Rendez-vous",
      description: "Les clients sans rendez-vous sont acceptés selon disponibilité.",
      requiresAppointment: false,
      items: [
        {
          icon: Scissors,
          title: "Coupe Homme",
          desc: "Coupe classique et efficace.",
          price: "15€",
          duration: "30 min",
        },
        {
          icon: Shield,
          title: "Barbe",
          desc: "Entretien et taille de barbe.",
          price: "10€",
          duration: "25 min",
        },
        {
          icon: Zap,
          title: "Coupe + Barbe",
          desc: "Service complet coupe et barbe.",
          price: "20€",
          duration: "60 min",
        },
      ],
    },
    {
      title: "Services Complémentaires",
      description: "Disponibles avec ou sans rendez-vous.",
      requiresAppointment: true,
      items: [
        {
          icon: Sparkles,
          title: "Coloration Cheveux",
          desc: "Coloration professionnelle, mèches ou couverture des cheveux blancs.",
          price: "de 15€ à 100€",
          duration: "Variable",
        },
        {
          icon: Star,
          title: "Soins du Visage",
          desc: "Nettoyage profond, gommage et hydratation pour une peau éclatante.",
          price: "de 15€ à 40€",
          duration: "30-45 min",
        },
      ],
    },
    {
      title: "VIP",
      description: "L'expérience de soin ultime pour messieurs.",
      requiresAppointment: true,
      items: [
        {
          icon: Crown,
          title: "Expérience VIP Complète",
          desc: "Coupe, rasage traditionnel, soin visage, massage crânien. Le luxe absolu.",
          price: "60€",
          duration: "90 min",
          vip: true,
        },
      ],
    },
  ],
  en: [
    {
      title: "With Appointment",
      description: "Book your slot for a premium experience without waiting.",
      requiresAppointment: true,
      items: [
        {
          icon: Scissors,
          title: "Men's Haircut",
          desc: "Classic cut tailored to your face shape with impeccable finishing.",
          price: "€25",
          duration: "30 min",
        },
        {
          icon: Shield,
          title: "Beard Trim",
          desc: "Sculpting and defining contours for a perfectly groomed beard.",
          price: "€15",
          duration: "25 min",
        },
        {
          icon: Zap,
          title: "Cut + Beard",
          desc: "The perfect duo. Men's haircut and beard trim in one session.",
          price: "€30",
          duration: "60 min",
          popular: true,
        },
      ],
    },
    {
      title: "Walk-in (No Appointment)",
      description: "Walk-in clients are accepted based on availability.",
      requiresAppointment: false,
      items: [
        {
          icon: Scissors,
          title: "Men's Haircut",
          desc: "Classic and efficient cut.",
          price: "€15",
          duration: "30 min",
        },
        {
          icon: Shield,
          title: "Beard Trim",
          desc: "Beard maintenance and trimming.",
          price: "€10",
          duration: "25 min",
        },
        {
          icon: Zap,
          title: "Cut + Beard",
          desc: "Complete haircut and beard service.",
          price: "€20",
          duration: "60 min",
        },
      ],
    },
    {
      title: "Complementary Services",
      description: "Available with or without an appointment.",
      requiresAppointment: true,
      items: [
        {
          icon: Sparkles,
          title: "Hair Coloring",
          desc: "Professional coloring, highlights or gray hair coverage.",
          price: "€15 to €100",
          duration: "Variable",
        },
        {
          icon: Star,
          title: "Facial Treatments",
          desc: "Deep cleansing, exfoliation and hydration for glowing skin.",
          price: "€15 to €40",
          duration: "30-45 min",
        },
      ],
    },
    {
      title: "VIP",
      description: "The ultimate grooming experience for gentlemen.",
      requiresAppointment: true,
      items: [
        {
          icon: Crown,
          title: "Complete VIP Experience",
          desc: "Cut, traditional shave, facial treatment, scalp massage. Absolute luxury.",
          price: "€60",
          duration: "90 min",
          vip: true,
        },
      ],
    },
  ],
};

const t = {
  fr: { tag: "Nos Prestations", title: "Services Premium", sub: "Du classique au prestige, chaque service est une expérience.", popular: "Populaire", vip: "VIP", book: "Réserver Maintenant" },
  en: { tag: "Our Services", title: "Premium Services", sub: "From classic to prestige, every service is an experience.", popular: "Popular", vip: "VIP", book: "Book Now" },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Services({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];
  const categories = serviceCategories[lang];

  const handleBooking = () => document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="services" className="section-padding bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase mb-4">{tx.tag}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
            {tx.title}
          </h2>
          <div className="divider-gold" />
          <p className="text-white/50 mt-4 max-w-xl mx-auto">{tx.sub}</p>
        </motion.div>

        <div className="space-y-24">
          {categories.map((category) => (
            <div key={category.title}>
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                className="text-center mb-10"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                  {category.title}
                </h3>
                {category.description && (
                  <p className="text-[#D4AF37] max-w-2xl mx-auto italic">{category.description}</p>
                )}
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {category.items.map((service, i) => (
                  <motion.div
                    key={service.title}
                    variants={fadeUp}
                    className={`card-luxury p-8 relative flex flex-col h-full overflow-hidden group ${service.vip ? "border-[#D4AF37]/40" : ""}`}
                  >
                    {/* VIP/Popular badge */}
                    {service.vip && (
                      <div className="absolute top-4 right-4 px-3 py-1 text-[10px] tracking-wider uppercase font-bold text-[#0a0a0a]" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D060)" }}>
                        {tx.vip}
                      </div>
                    )}
                    {service.popular && !service.vip && (
                      <div className="absolute top-4 right-4 px-3 py-1 text-[10px] tracking-wider uppercase font-bold text-[#D4AF37] border border-[#D4AF37]/50">
                        {tx.popular}
                      </div>
                    )}

                    {/* Gold glow on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 70%)" }} />

                    {/* Icon */}
                    <div className={`w-12 h-12 flex items-center justify-center mb-6 transition-all duration-300 ${service.vip ? "bg-[#D4AF37]/10 border border-[#D4AF37]/40" : "border border-white/10 group-hover:border-[#D4AF37]/40"}`}>
                      <service.icon className={`w-6 h-6 ${service.vip ? "text-[#D4AF37]" : "text-white/60 group-hover:text-[#D4AF37]"} transition-colors duration-300`} />
                    </div>

                    {/* Content */}
                    <h4 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                      {service.title}
                    </h4>
                    <p className="text-white/50 text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>

                    {/* Footer */}
                    <div className="mt-auto">
                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div>
                          <p className="text-[#D4AF37] text-2xl font-bold">{service.price}</p>
                          <p className="text-white/30 text-xs">{service.duration}</p>
                        </div>
                      </div>
                      
                      {category.requiresAppointment && (
                        <button
                          onClick={handleBooking}
                          className="w-full mt-6 py-3 bg-[#D4AF37]/10 hover:bg-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#D4AF37] hover:text-[#0a0a0a] text-xs font-bold tracking-wider uppercase transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
                        >
                          {tx.book}
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
