"use client";

import { Scissors, Instagram } from "lucide-react";
import Link from "next/link";

// TikTok icon SVG since Lucide doesn't have it
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z" />
    </svg>
  );
}

const t = {
  fr: {
    tagline: "L'excellence du barbier à Lourdes",
    legal: "Mentions légales",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
    followUs: "Nous suivre",
    services: "Services",
    serviceList: ["Coupe Homme", "Dégradé", "Taille de Barbe", "Rasage Traditionnel", "VIP Grooming"],
  },
  en: {
    tagline: "Premium barbering excellence in Lourdes",
    legal: "Legal notices",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
    followUs: "Follow us",
    services: "Services",
    serviceList: ["Men's Haircut", "Fade", "Beard Trim", "Traditional Shave", "VIP Grooming"],
  },
};

export default function Footer({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5" style={{ background: "#050505" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-24 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center">
                <Scissors className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                  Barber Shop
                </p>
                <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Lourdes</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">{tx.tagline}</p>
            <p className="text-white/30 text-xs">20, Av. Général Baron Maransin, 65100 Lourdes</p>
            <p className="text-white/30 text-xs mt-1">+33661640579</p>
            <p className="text-white/30 text-xs mt-1">
              <a href="mailto:Barbershop.lourdes@gmail.com" className="hover:text-[#D4AF37] transition-colors duration-300">
                Barbershop.lourdes@gmail.com
              </a>
            </p>
            <p className="text-white/40 text-xs mt-4">Ouvert du lundi au samedi de 09h30 à 20h30. Fermé le dimanche.</p>
          </div>

          {/* Services */}
          <div>
            <p className="text-white/70 text-xs font-semibold tracking-[0.2em] uppercase mb-5">{tx.services}</p>
            <ul className="space-y-3">
              {tx.serviceList.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-white/40 text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/70 text-xs font-semibold tracking-[0.2em] uppercase mb-5">{tx.followUs}</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://instagram.com/barbershop65100"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/40 hover:text-[#D4AF37] transition-colors duration-300 group"
              >
                <div className="w-8 h-8 border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37]/40 transition-colors duration-300">
                  <Instagram className="w-4 h-4" />
                </div>
                <span className="text-sm">@barbershop65100</span>
              </a>
              <a
                href="https://tiktok.com/@barbershoplourdes"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/40 hover:text-[#D4AF37] transition-colors duration-300 group"
              >
                <div className="w-8 h-8 border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37]/40 transition-colors duration-300">
                  <TikTokIcon className="w-4 h-4" />
                </div>
                <span className="text-sm">@barbershoplourdes</span>
              </a>
              <a
                href="https://www.snapchat.com/Barbershop.65"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/40 hover:text-[#D4AF37] transition-colors duration-300 group"
              >
                <div className="w-8 h-8 border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37]/40 transition-colors duration-300">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
  <path d="M12.166 2C9.495 2 7.077 3.438 5.768 5.674c-.66 1.13-.88 2.361-.88 3.574v.463c-.43.19-.903.29-1.388.29-.43 0-.814-.1-1.1-.19l-.22-.07-.22.17c-.11.08-.17.21-.17.35 0 .33.28.63.77.84.11.05.5.19.5.19s-.06.24-.39.56c-.22.21-.22.56 0 .77.17.17.42.25.7.25.31 0 .63-.1.88-.28.39-.28.7-.28.84-.19.22.14.28.49.14.98-.42 1.47-1.82 2.43-3.15 3.01-.35.15-.56.49-.49.84.14.7 1.26.98 2.1 1.12.07.42.21.91.56 1.05.14.07.28.07.42.07.35 0 .7-.14 1.05-.28.49-.21 1.05-.42 1.75-.42.56 0 1.05.14 1.54.42.7.42 1.4.63 2.17.63.77 0 1.47-.21 2.17-.63.49-.28.98-.42 1.54-.42.7 0 1.26.21 1.75.42.35.14.7.28 1.05.28.14 0 .28 0 .42-.07.35-.14.49-.63.56-1.05.84-.14 1.96-.42 2.1-1.12.07-.35-.14-.69-.49-.84-1.33-.58-2.73-1.54-3.15-3.01-.14-.49-.08-.84.14-.98.14-.09.45-.09.84.19.25.18.57.28.88.28.28 0 .53-.08.7-.25.22-.21.22-.56 0-.77-.33-.32-.39-.56-.39-.56s.39-.14.5-.19c.49-.21.77-.51.77-.84 0-.14-.06-.27-.17-.35l-.22-.17-.22.07c-.286.09-.67.19-1.1.19-.485 0-.958-.1-1.388-.29v-.463c0-1.213-.22-2.444-.88-3.574C17.089 3.438 14.671 2 12 2h.166z"/>
</svg>
                </div>
                <span className="text-sm">@Barbershop.65</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {year} Barber Shop Lourdes. {tx.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="text-white/25 text-xs hover:text-[#D4AF37] transition-colors duration-300">
              {tx.legal}
            </Link>
            <Link href="/politique-confidentialite" className="text-white/25 text-xs hover:text-[#D4AF37] transition-colors duration-300">
              {tx.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
