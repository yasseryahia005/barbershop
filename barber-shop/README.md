# Barber Shop Lourdes — Site Web Premium

Site web premium pour **Barber Shop Lourdes**, construit avec **Next.js 15**, **TypeScript**, **Tailwind CSS v4** et **Framer Motion**.add

## 🚀 Démarrage rapide

```bash
cd barber-shop
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📦 Installation des dépendances

```bash
npm install
```

## 🛠️ Scripts

| Commande | Description |
|---|---|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Génère le build de production |
| `npm start` | Lance le build de production |

## 📁 Structure du projet

```
barber-shop/
├── app/
│   ├── globals.css           # Styles globaux + design tokens
│   ├── layout.tsx            # Layout racine + SEO + données structurées
│   ├── page.tsx              # Page d'accueil principale
│   ├── mentions-legales/     # Page mentions légales
│   └── politique-confidentialite/ # Politique RGPD
├── components/
│   ├── Navbar.tsx            # Navbar sticky + switcher de langue
│   ├── Loader.tsx            # Animation de chargement
│   ├── Hero.tsx              # Section héro plein écran
│   ├── About.tsx             # À propos + valeurs + stats
│   ├── Services.tsx          # Cartes de tarification
│   ├── Gallery.tsx           # Galerie masonry + lightbox
│   ├── Booking.tsx           # Formulaire de réservation en ligne
│   ├── Reviews.tsx           # Avis clients style Google
│   ├── Contact.tsx           # Contact + horaires + carte
│   ├── Footer.tsx            # Pied de page + réseaux sociaux
│   └── WhatsAppButton.tsx    # Bouton WhatsApp flottant
└── public/                   # Assets statiques
```

## 🌐 Déploiement sur Vercel

### Option 1 : Interface Vercel (recommandé)
1. Pousser le code sur GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. Cliquer **"New Project"** → Importer le repo
4. Vercel détecte automatiquement Next.js
5. Cliquer **Deploy** ✅

### Option 2 : CLI Vercel
```bash
npm install -g vercel
vercel
```

## 🎨 Design

- **Palette** : Noir `#0a0a0a` · Or `#D4AF37` · Blanc
- **Typographie** : Playfair Display (titres) · Inter (corps)
- **Animations** : Framer Motion avec `whileInView`
- **Mode** : Dark luxury uniquement

## 📱 Fonctionnalités

- ✅ Navbar sticky avec détection de section active
- ✅ Switcher français/anglais
- ✅ Animation de chargement
- ✅ Héros plein écran avec image Unsplash
- ✅ Section À propos avec stats animées
- ✅ 6 cartes de services avec prix
- ✅ Galerie masonry avec lightbox
- ✅ Formulaire de réservation en ligne
- ✅ 6 avis clients avec étoiles
- ✅ Contact avec Google Maps embarquée
- ✅ Bouton WhatsApp flottant
- ✅ SEO + données structurées Schema.org
- ✅ Design responsive (mobile, tablet, desktop)
- ✅ Mentions légales + Politique RGPD
