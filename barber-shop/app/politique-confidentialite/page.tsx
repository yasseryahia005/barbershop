import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Barber Shop Lourdes",
  description: "Politique de confidentialité du Barber Shop Lourdes.",
};

export default function PolitiqueConfidentialite() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8" style={{ fontFamily: "var(--font-playfair)" }}>
          Politique de Confidentialité
        </h1>
        <div className="space-y-6 text-white/60 text-sm leading-relaxed">
          <div>
            <h2 className="text-[#D4AF37] font-semibold mb-2">Collecte des données</h2>
            <p>Barber Shop Lourdes collecte uniquement les données nécessaires à la gestion des réservations en ligne (nom, téléphone, email). Ces données ne sont jamais transmises à des tiers.</p>
          </div>
          <div>
            <h2 className="text-[#D4AF37] font-semibold mb-2">Vos droits</h2>
            <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Contactez-nous à : contact@barber-shop-lourdes.fr</p>
          </div>
          <div>
            <h2 className="text-[#D4AF37] font-semibold mb-2">Cookies</h2>
            <p>Ce site n'utilise pas de cookies de tracking. Seuls les cookies techniques nécessaires au bon fonctionnement du site sont utilisés.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
