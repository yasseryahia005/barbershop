import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Barber Shop Lourdes | Barbier Premium à Lourdes",
  description:
    "Votre barbier premium à Lourdes. Coupes homme, dégradé, taille de barbe, rasage traditionnel. Réservez en ligne. Expert en grooming masculin au cœur des Pyrénées.",
  keywords: [
    "barbier lourdes",
    "barber shop lourdes",
    "coupe homme lourdes",
    "barbe lourdes",
    "dégradé lourdes",
    "rasage traditionnel lourdes",
    "barbier hautes-pyrénées",
  ],
  authors: [{ name: "Barber Shop Lourdes" }],
  creator: "Barber Shop Lourdes",
  openGraph: {
    title: "Barber Shop Lourdes | Barbier Premium",
    description:
      "Votre barbier premium à Lourdes. Coupes homme, dégradé, taille de barbe, rasage traditionnel.",
    locale: "fr_FR",
    type: "website",
    siteName: "Barber Shop Lourdes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Barber Shop Lourdes | Barbier Premium",
    description:
      "Votre barbier premium à Lourdes. Coupes homme, dégradé, taille de barbe, rasage traditionnel.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://barber-shop-lourdes.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              name: "Barber Shop Lourdes",
              description:
                "Barbier premium à Lourdes – coupes homme, dégradé, rasage traditionnel.",
              url: "https://barber-shop-lourdes.fr",
              telephone: "+33-6-61-64-05-79",
              email: "contact@barber-shop-lourdes.fr",
              address: {
                "@type": "PostalAddress",
                streetAddress: "20 Av. Général Baron Maransin",
                addressLocality: "Lourdes",
                postalCode: "65100",
                addressCountry: "FR",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "19:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
              priceRange: "€€",
              currenciesAccepted: "EUR",
              paymentAccepted: "Cash, Credit Card",
              image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200",
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
