# 🎩 EZCENTIALS - Boutique de Luxe

<div align="center">

**Une boutique de luxe moderne et élégante pour la mode haut de gamme**

[![Next.js](https://img.shields.io/badge/Next.js-16.0.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)

</div>

---

## 📋 Vue d'ensemble

**EZCENTIALS** est une plateforme e-commerce premium spécialisée dans la mode de luxe. Le site offre une expérience shopping raffinée avec des produits haut de gamme de marques prestigieuses telles que Hugo Boss, Max Mara, Bottega Veneta, Loro Piana, Moncler et bien d'autres.

### ✨ Caractéristiques principales

- 🌍 **Multi-langue** : Interface entièrement traduite en allemand (par défaut) avec support de 5 langues
- 🎨 **Design Premium** : Animations fluides avec Framer Motion et design élégant
- 🛍️ **E-commerce Complet** : Catalogue, panier, checkout et authentification
- 🖼️ **Images Optimisées** : Utilisation de Next.js Image pour des performances optimales
- 📱 **Responsive** : Adapté à tous les écrans (mobile, tablette, desktop)
- ⚡ **Performance** : Build optimisé avec Next.js 16 et Turbopack

---

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ ou supérieur
- pnpm (ou npm/yarn)

### Installation

```bash
# Cloner le repository
git clone [votre-repo-url]
cd v0-onverra

# Installer les dépendances
pnpm install

# Lancer le serveur de développement
pnpm dev

# Le site sera accessible sur http://localhost:3000
```

### Build de production

```bash
# Construire pour la production
pnpm build

# Lancer le serveur de production
pnpm start
```

---

## 📁 Structure du projet

```
v0-onverra/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── layout.tsx         # Layout principal
│   ├── cart/              # Page panier
│   ├── checkout/          # Page paiement
│   ├── category/          # Pages catégories
│   └── product/           # Pages produits
├── components/            # Composants réutilisables
│   ├── Layout/            # Header, Footer, MegaMenu
│   ├── Product/           # ProductCard
│   └── UI/                # Button, etc.
├── context/               # Context React (Language, Shop)
├── i18n/                  # Traductions multilingues
├── services/              # Données produits (mockData)
└── styles/                # Styles globaux
```

---

## 🛠️ Technologies utilisées

- **Next.js 16.0.3** - Framework React avec App Router
- **React 19.2.0** - Bibliothèque UI moderne
- **TypeScript 5.0** - Typage statique
- **Tailwind CSS 4.1** - Framework CSS utility-first
- **Framer Motion 12.23** - Animations fluides
- **Lucide React** - Icônes modernes

---

## 📚 Documentation

Pour plus de détails, consultez le fichier **[PRESENTATION.md](./PRESENTATION.md)** qui contient :
- Vue d'ensemble complète du projet
- Architecture détaillée
- Fonctionnalités complètes
- Guide de développement
- Instructions de déploiement

---

## 🎯 Fonctionnalités

### Pages principales

- 🏠 **Accueil** : Hero cinématographique, produits vedettes, menu catégories
- 🛍️ **Catalogue** : Affichage par catégories (Hommes, Femmes, Accessoires, Hiver)
- 📦 **Produit** : Fiche détaillée avec galerie d'images, sélection taille/couleur
- 🛒 **Panier** : Gestion des articles et résumé de commande
- 💳 **Checkout** : Processus de commande en 2 étapes
- 👤 **Profil** : Détails du compte et historique des commandes
- 🎯 **Designers** : Liste complète des marques disponibles

### Navigation

- **MegaMenu** : Menu contextuel avec images et descriptions
- **Header transparent** : S'adapte au scroll sur la page d'accueil
- **Mobile Menu** : Menu plein écran pour mobile
- **Sélecteur de langue** : Support multilingue (DE, EN, FR, ES, PT)

---

## 🌍 Localisation

Le site est entièrement traduit en **allemand par défaut** avec support de :
- 🇩🇪 Allemand (DE) - Langue par défaut
- 🇬🇧 Anglais (EN)
- 🇫🇷 Français (FR)
- 🇪🇸 Espagnol (ES)
- 🇵🇹 Portugais (PT)

Tous les contenus texte (navigation, boutons, descriptions produits) sont traduits.

---

## 📦 Scripts disponibles

```bash
pnpm dev      # Serveur de développement
pnpm build    # Build de production
pnpm start    # Serveur de production
pnpm lint     # Vérification du code
```

---

## 🚀 Déploiement

Le projet est prêt pour le déploiement sur **Vercel** :

1. Connecter le repository GitHub à Vercel
2. Vercel détecte automatiquement Next.js
3. Déploiement automatique à chaque push

**Lien de déploiement** : [Vercel](https://vercel.com/deogracias085-4642s-projects/v0-onverra)

---

## 📞 Support

- **Repository** : [GitHub](https://github.com/Yanick301/finallliste)
- **Issues** : [Rapporter un bug](https://github.com/Yanick301/finallliste/issues)

---

<div align="center">

**EZCENTIALS** - *Définir le luxe pour l'ère moderne*

Fait avec ❤️ en utilisant Next.js, React et Tailwind CSS

</div>
