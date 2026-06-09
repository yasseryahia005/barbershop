"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scissors, Menu, X, Globe } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#accueil", label: "Accueil", labelEn: "Home" },
  { href: "#about", label: "À Propos", labelEn: "About" },
  { href: "#services", label: "Services", labelEn: "Services" },
  { href: "#galerie", label: "Galerie", labelEn: "Gallery" },
  { href: "#reservation", label: "Réservation", labelEn: "Booking" },
  { href: "#avis", label: "Avis", labelEn: "Reviews" },
  { href: "#contact", label: "Contact", labelEn: "Contact" },
];

export default function Navbar({ lang, setLang }: { lang: "fr" | "en"; setLang: (l: "fr" | "en") => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-dark py-3 shadow-2xl" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center group-hover:bg-[#D4AF37] transition-all duration-300">
              <Scissors className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0a0a0a] transition-colors duration-300" />
            </div>
            <div>
              <p className="text-[#D4AF37] font-bold text-sm tracking-[0.2em] uppercase leading-none" style={{ fontFamily: "var(--font-playfair)" }}>
                Barber Shop
              </p>
              <p className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Lourdes</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 relative group ${
                    isActive ? "text-[#D4AF37]" : "text-white/70 hover:text-white"
                  }`}
                >
                  {lang === "fr" ? link.label : link.labelEn}
                  <span className={`absolute -bottom-1 left-0 h-px bg-[#D4AF37] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                </button>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "fr" ? "en" : "fr")}
              className="hidden md:flex items-center gap-2 text-xs tracking-wider text-white/50 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <Globe className="w-4 h-4" />
              {lang === "fr" ? "EN" : "FR"}
            </button>

            {/* CTA */}
            <button
              onClick={() => handleNavClick("#reservation")}
              className="hidden md:inline-flex btn-primary text-xs"
            >
              {lang === "fr" ? "Réserver" : "Book Now"}
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white hover:text-[#D4AF37] transition-colors"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "rgba(10,10,10,0.98)" }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-semibold tracking-widest uppercase text-white/80 hover:text-[#D4AF37] transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {lang === "fr" ? link.label : link.labelEn}
                </motion.button>
              ))}
              <div className="flex items-center gap-6 mt-4">
                <button
                  onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                  className="flex items-center gap-2 text-sm text-white/50 hover:text-[#D4AF37] transition-colors"
                >
                  <Globe className="w-4 h-4" /> {lang === "fr" ? "EN" : "FR"}
                </button>
                <button
                  onClick={() => { handleNavClick("#reservation"); }}
                  className="btn-primary"
                >
                  {lang === "fr" ? "Réserver" : "Book Now"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
