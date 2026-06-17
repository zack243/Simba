# SIMBA Smart TV - Site Web Premium

Site one-page premium pour la marque SIMBA, une marque de téléviseurs.

## 🎨 Design

- **Style** : Premium, moderne, sombre, technologique
- **Couleurs** : Bleu profond, noir, blanc, avec effets de lumière bleue
- **Inspiration** : Samsung, Sony, LG TV

## 🚀 Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icônes)

## 📁 Structure

```
Simba/
├── src/
│   ├── app/              # Pages Next.js
│   │   ├── globals.css   # Styles globaux
│   │   ├── layout.tsx    # Layout racine
│   │   └── page.tsx      # Page d'accueil
│   ├── components/       # Composants React
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── PictureQuality.tsx
│   │   ├── SmartTV.tsx
│   │   ├── Football.tsx
│   │   ├── Gaming.tsx
│   │   ├── Design.tsx
│   │   ├── Family.tsx
│   │   ├── Products.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── context/          # Contextes React
│   │   └── LanguageContext.tsx
│   ├── translations/     # Traductions
│   │   └── index.ts
│   └── lib/              # Utilitaires
├── public/               # Fichiers statiques
│   └── images/
│       └── simba/        # Images du projet
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

## 🌍 Bilingue FR/EN

Le site supporte deux langues :
- Français (FR) - par défaut
- Anglais (EN)

Sélection via le bouton dans la navbar.

## 📱 Responsive

- Mobile (menu hamburger)
- Tablette
- Desktop

## 🖼️ Images

Les images sont chargées depuis Unsplash (URLs directes) pour l'instant. Vous pouvez les remplacer par vos propres images SIMBA dans `public/images/simba/`.

## ⚡ Installation et Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en mode développement
npm run dev

# 3. Ouvrir dans le navigateur
http://localhost:3000
```

## 📦 Build pour Production

```bash
npm run build
```

## 📝 Sections du Site

1. **Navbar** - Navigation fixe avec changement de langue
2. **Hero** - Section d'accueil fullscreen
3. **Picture Quality** - Qualité d'image
4. **Smart TV** - Android TV et applications
5. **Football** - Sports et football
6. **Gaming** - Mode gaming
7. **Design** - Design élégant
8. **Family** - Moments en famille
9. **Products** - Gamme de produits (32", 43", 55")
10. **Contact** - Informations de contact
11. **Footer** - Pied de page

## 🎯 Caractéristiques

- ✅ Animations fluides avec Framer Motion
- ✅ Design premium et moderne
- ✅ 100% responsive
- ✅ Bilingue FR/EN
- ✅ SEO optimisé
- ✅ Performances optimisées
- ✅ Code propre et modulaire

## 📞 Contact

Pour toute question ou suggestion, contactez-nous via :
- WhatsApp
- Facebook
- Instagram

---

© 2024 SIMBA TV. Tous droits réservés.
