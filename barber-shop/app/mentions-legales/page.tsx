import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales | Barber Shop Lourdes",
  description: "Mentions légales du Barber Shop Lourdes.",
};

export default function MentionsLegales() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8" style={{ fontFamily: "var(--font-playfair)" }}>
          Mentions Légales
        </h1>
        <div className="space-y-6 text-white/60 text-sm leading-relaxed">
          <div>
            <h2 className="text-[#D4AF37] font-semibold mb-2">Éditeur du site</h2>
            <p>Barber Shop Lourdes<br />12 Rue du Gave, 65100 Lourdes, France<br />Téléphone : +33 5 62 42 00 00<br />Email : contact@barber-shop-lourdes.fr</p>
          </div>
          <div>
            <h2 className="text-[#D4AF37] font-semibold mb-2">Hébergement</h2>
            <p>Ce site est hébergé par Vercel Inc., 340 Pine Street, Suite 700, San Francisco, CA 94104, USA.</p>
          </div>
          <div>
            <h2 className="text-[#D4AF37] font-semibold mb-2">Propriété intellectuelle</h2>
            <p>L'ensemble du contenu de ce site (textes, images, graphismes, logo) est la propriété exclusive de Barber Shop Lourdes et est protégé par les lois françaises et internationales relatives à la propriété intellectuelle.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
