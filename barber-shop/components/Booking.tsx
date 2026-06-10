"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle, Calendar, User, Phone, Clock } from "lucide-react";

const servicesFr = [
  "Coupe Homme (Avec RDV)",
  "Barbe (Avec RDV)",
  "Coupe + Barbe (Avec RDV)",
  "Coloration Cheveux",
  "Soins du Visage",
  "Expérience VIP Complète"
];
const servicesEn = [
  "Men's Haircut (With Appt)",
  "Beard Trim (With Appt)",
  "Cut + Beard (With Appt)",
  "Hair Coloring",
  "Facial Treatments",
  "Complete VIP Experience"
];

// Generate 30-min slots from 09:30 to 20:30
const generateTimeSlots = (start = "09:30", end = "20:30") => {
  const slots: string[] = [];
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  let date = new Date();
  date.setHours(sh, sm, 0, 0);
  const endDate = new Date();
  endDate.setHours(eh, em, 0, 0);
  while (date <= endDate) {
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    slots.push(`${hh}:${mm}`);
    date = new Date(date.getTime() + 30 * 60 * 1000);
  }
  return slots;
};
const timeSlots = generateTimeSlots();

const t = {
  fr: {
    tag: "Prise de Rendez-vous",
    title: "Réservez Votre Session",
    sub: "Disponible 24h/24 — Confirmation immédiate par WhatsApp.",
    name: "Nom complet",
    phone: "Téléphone",
    service: "Service souhaité",
    date: "Date",
    time: "Heure",
    submit: "Confirmer la Réservation",
    successTitle: "Réservation Confirmée !",
    successMsg: "Nous vous enverrons un message WhatsApp pour confirmer votre rendez-vous. Merci de votre confiance.",
    note: "Annulation gratuite jusqu'à 24h avant votre rendez-vous.",
  },
  en: {
    tag: "Online Booking",
    title: "Book Your Session",
    sub: "Available 24/7 — Instant WhatsApp confirmation.",
    name: "Full name",
    phone: "Phone",
    service: "Requested service",
    date: "Date",
    time: "Time",
    submit: "Confirm Booking",
    successTitle: "Booking Confirmed!",
    successMsg: "We'll send you a WhatsApp message to confirm your appointment. Thank you for your trust.",
    note: "Free cancellation up to 24h before your appointment.",
  },
};

export default function Booking({ lang }: { lang: "fr" | "en" }) {
  const tx = t[lang];
  const services = lang === "fr" ? servicesFr : servicesEn;

  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", time: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSunday = (dateStr: string) => {
    try {
      const d = new Date(dateStr + "T00:00:00");
      return d.getDay() === 0;
    } catch {
      return false;
    }
  };

  const isWithinBusinessHours = (timeStr: string) => {
    return timeSlots.includes(timeStr);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validation
    if (!form.name.trim() || !form.phone.trim() || !form.service || !form.date || !form.time) {
      setError(lang === "fr" ? "Veuillez remplir tous les champs requis." : "Please fill all required fields.");
      return;
    }
    if (isSunday(form.date)) {
      setError(lang === "fr" ? "Nous sommes fermés le dimanche. Choisissez un autre jour." : "We are closed on Sundays. Please choose another day.");
      return;
    }
    if (!isWithinBusinessHours(form.time)) {
      setError(lang === "fr" ? "Veuillez choisir une heure entre 09:30 et 20:30." : "Please choose a time between 09:30 and 20:30.");
      return;
    }

    // Build WhatsApp message
    const barberPhone = "+33 6 61 64 05 79";
    const barberName = lang === "fr" ? "Barber Lotfi" : "Barber Lotfi";

    const notesLine = form.notes.trim() ? (lang === "fr" ? `\nNotes : ${form.notes}` : `\nNotes: ${form.notes}`) : "";
    
    const message = lang === "fr"
      ? `Bonjour ${barberName},\n\nJe souhaite réserver :\n\nNom : ${form.name}\nTéléphone : ${form.phone}\nService : ${form.service}\nDate : ${form.date}\nHeure : ${form.time}${notesLine}\n\nMerci.`
      : `Hello ${barberName},\n\nI would like to book:\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nDate: ${form.date}\nTime: ${form.time}${notesLine}\n\nThank you.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${barberPhone}?text=${encodedMessage}`;

    // Show success message
    setSubmitted(true);

    // Open WhatsApp in a new tab after a short delay
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 500);
  };

  const today = new Date().toISOString().split("T")[0];

  const businessNotice = lang === "fr" ? "Ouvert du lundi au samedi de 09h30 à 20h30. Fermé le dimanche." : "Open Monday to Saturday from 09:30 to 20:30. Closed on Sunday.";

  return (
    <section id="reservation" className="section-padding bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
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

        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass p-8 md:p-12"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center w-20 h-20 border-2 border-[#D4AF37] mb-8"
              >
                <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                {tx.successTitle}
              </h3>
              <p className="text-white/60 max-w-md mx-auto leading-relaxed">{tx.successMsg}</p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline mt-8"
              >
                {lang === "fr" ? "Nouvelle réservation" : "New booking"}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-white/60 text-xs tracking-wider uppercase flex items-center gap-2">
                    <User className="w-3 h-3" /> {tx.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 focus:border-[#D4AF37] outline-none px-4 py-3 text-white text-sm transition-colors duration-300"
                    placeholder="Jean Dupont"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-white/60 text-xs tracking-wider uppercase flex items-center gap-2">
                    <Phone className="w-3 h-3" /> {tx.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 focus:border-[#D4AF37] outline-none px-4 py-3 text-white text-sm transition-colors duration-300"
                    placeholder="+33 6 00 00 00 00"
                  />
                </div>

                {/* Service */}
                <div className="space-y-2">
                  <label className="text-white/60 text-xs tracking-wider uppercase">{tx.service}</label>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#D4AF37] outline-none px-4 py-3 text-white text-sm transition-colors duration-300 appearance-none"
                  >
                    <option value="" disabled>{lang === "fr" ? "Choisir un service" : "Choose a service"}</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Notes */}
                <div className="md:col-span-2 space-y-2">
                  <label className="text-white/60 text-xs tracking-wider uppercase">{lang === 'fr' ? 'Notes (optionnel)' : 'Additional notes (optional)'}</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 focus:border-[#D4AF37] outline-none px-4 py-3 text-white text-sm transition-colors duration-300 min-h-[80px] resize-none"
                    placeholder={lang === 'fr' ? 'Précisez des informations supplémentaires...' : 'Any additional information...'}
                  />
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label className="text-white/60 text-xs tracking-wider uppercase flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> {tx.date}
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (isSunday(val)) {
                        setForm({ ...form, date: "" });
                        setError(lang === "fr" ? "Sélection non valide — fermé le dimanche." : "Invalid selection — closed on Sunday.");
                        return;
                      }
                      setError(null);
                      setForm({ ...form, date: val });
                    }}
                    className="w-full bg-white/5 border border-white/10 focus:border-[#D4AF37] outline-none px-4 py-3 text-white text-sm transition-colors duration-300 [color-scheme:dark]"
                  />
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <label className="text-white/60 text-xs tracking-wider uppercase flex items-center gap-2">
                    <Clock className="w-3 h-3" /> {tx.time}
                  </label>
                  <select
                    required
                    value={form.time}
                    onChange={(e) => {
                      setError(null);
                      setForm({ ...form, time: e.target.value });
                    }}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#D4AF37] outline-none px-4 py-3 text-white text-sm transition-colors duration-300 appearance-none"
                  >
                    <option value="" disabled>{lang === "fr" ? "Choisir un horaire" : "Choose a time"}</option>
                    {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                {error && <p className="text-red-400 text-sm text-center mb-2">{error}</p>}
                <div className="text-white/40 text-xs text-center mb-4">{businessNotice}</div>
                <button
                  type="submit"
                  className="btn-primary w-full justify-center text-sm"
                >
                  {tx.submit}
                </button>
                <p className="text-white/30 text-xs text-center mt-4">{tx.note}</p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
