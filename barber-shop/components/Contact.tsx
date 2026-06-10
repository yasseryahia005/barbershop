"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

const t = {
  fr: {
    tag: "Nous Trouver",
    title: "Contactez-Nous",
    sub: "Venez nous rendre visite au cœur de Lourdes.",
    address: "20, Av. Général Baron Maransin, 65100 Lourdes",
    phone: "+33661640579",
    email: "Barbershop.lourdes@gmail.com",
    hours: "Horaires d'ouverture",
    schedule: [
      { days: "Lundi – Samedi", time: "09h30 – 20h30" },
      { days: "Dimanche", time: "Fermé" },
    ],
    mapBtn: "Ouvrir dans Google Maps",
    ctaTitle: "Prêt à Vous Transformer ?",
    ctaBtn: "Réserver Maintenant",
  },
  en: {
    tag: "Find Us",
    title: "Contact Us",
    sub: "Come visit us in the heart of Lourdes.",
    address: "20, Av. Général Baron Maransin, 65100 Lourdes",
    phone: "+33661640579",
    email: "Barbershop.lourdes@gmail.com",
    hours: "Opening Hours",
    schedule: [
      { days: "Monday – Saturday", time: "09:30 – 20:30" },
      { days: "Sunday", time: "Closed" },
    ],
    mapBtn: "Open in Google Maps",
    ctaTitle: "Ready for a Transformation?",
    ctaBtn: "Book Now",
  },
};

export default function Contact({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];

  const mapsUrl = "https://maps.app.goo.gl/C7bks5Q2B6mzbTaK6?g_st=iw";

  return (
    <section id="contact" className="section-padding bg-[#0a0a0a]">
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

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Info cards */}
            {[
              { icon: MapPin, label: tx.address, link: mapsUrl },
              { icon: Phone, label: tx.phone, link: `tel:${tx.phone.replace(/\s/g, "")}` },
              { icon: Mail, label: tx.email, link: `mailto:${tx.email}` },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target={item.icon === MapPin ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass p-5 group hover:border-[#D4AF37]/40 transition-all duration-300"
              >
                <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-all duration-300">
                  <item.icon className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0a0a0a] transition-colors duration-300" />
                </div>
                <span className="text-white/70 group-hover:text-white transition-colors duration-300">{item.label}</span>
              </a>
            ))}

            {/* Hours */}
            <div className="glass p-6">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="w-5 h-5 text-[#D4AF37]" />
                <p className="text-white font-semibold tracking-wider uppercase text-sm">{tx.hours}</p>
              </div>
              <div className="space-y-3">
                {tx.schedule.map((s, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                    <span className="text-white/50 text-sm">{s.days}</span>
                    <span className={`text-sm font-medium ${s.time.toLowerCase().includes("fermé") || s.time.toLowerCase().includes("closed") ? "text-white/30" : "text-[#D4AF37]"}`}>
                      {s.time}
                    </span>
                  </div>
                ))}
                <div className="pt-3 text-white/40 text-xs">Ouvert du lundi au samedi de 09h30 à 20h30. Fermé le dimanche.</div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="relative overflow-hidden" style={{ height: "380px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11677.60376892853!2d-0.04938!3d43.09413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd564f2e8459f7c3%3A0x40665174812d890!2sLourdes%2C%2065100!5e0!3m2!1sfr!2sfr!4v1699999999999!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(95%) contrast(85%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Barber Shop Lourdes - Google Maps"
              />
              <div className="absolute inset-0 border border-[#D4AF37]/20 pointer-events-none" />
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full justify-center"
            >
              <ExternalLink className="w-4 h-4" />
              {tx.mapBtn}
            </a>
          </motion.div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 text-center glass p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 70%)" }} />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            {tx.ctaTitle}
          </h3>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            {lang === "fr" ? "Réservez votre créneau en ligne en moins de 2 minutes." : "Book your slot online in less than 2 minutes."}
          </p>
          <button
            onClick={() => document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary"
          >
            {tx.ctaBtn}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
