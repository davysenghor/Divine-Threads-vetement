# 🙏 Divine Threads - Site Web Premium

Site web vitrine pour marque de vêtements chrétiens avec design mobile-first premium.

## ✨ Caractéristiques

- **Design Premium Mobile-First** : Optimisé pour smartphones et tablettes
- **Animations Fluides** : Effets de scroll, particules, transitions élégantes
- **Glassmorphism** : Effets de verre modernes
- **Palette Or/Noir/Blanc** : Design luxueux et élégant
- **Responsive** : S'adapte à tous les écrans (mobile, tablette, desktop)
- **Performance** : Chargement rapide et optimisé

## 📁 Structure du Projet

```
Marque/
├── index.html              # Page d'accueil
├── collections.html        # Page catalogue
├── about.html             # Page à propos
├── css/
│   ├── style.css          # Styles de base et design system
│   └── components.css     # Composants (navigation, cards, etc.)
├── js/
│   └── main.js           # JavaScript principal
└── README.md             # Ce fichier
```

## 🚀 Démarrage Rapide

### Option 1 : Ouvrir Directement
1. Double-cliquez sur `index.html`
2. Le site s'ouvrira dans votre navigateur par défaut

### Option 2 : Serveur Local (Recommandé)
Pour une meilleure expérience, utilisez un serveur local :

**Avec Python :**
```bash
# Python 3
python -m http.server 8000

# Puis ouvrez : http://localhost:8000
```

**Avec Node.js (npx) :**
```bash
npx serve

# Ou avec live-server pour le rechargement automatique
npx live-server
```

**Avec PHP :**
```bash
php -S localhost:8000
```

## 📱 Pages Disponibles

### 🏠 Accueil (`index.html`)
- Hero section avec animation
- Section "Notre Histoire"
- Grille de collections phares (6 produits)
- Témoignages clients
- Newsletter
- Formulaire de contact

### 👕 Collections (`collections.html`)
- Catalogue complet (12 produits)
- Filtres par catégorie (Foi, Espérance, Amour, Grâce)
- Animations au scroll

### 📖 Notre Histoire (`about.html`)
- Histoire de la marque
- Valeurs (6 cartes)
- Mission (4 objectifs)
- Timeline du parcours

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `css/style.css` via des variables CSS :

```css
:root {
  --color-primary: #1a1a2e;      /* Noir profond */
  --color-secondary: #d4af37;    /* Or élégant */
  --color-accent: #ffffff;       /* Blanc pur */
  --color-background: #0f0f1e;   /* Fond sombre */
}
```

### Typographie
Polices utilisées (Google Fonts) :
- **Montserrat** : Titres (bold, 700-800)
- **Inter** : Corps de texte (regular, 400-600)
- **Playfair Display** : Citations bibliques (italic)

### Images de Produits
Pour remplacer les placeholders emoji par vos vraies photos :

1. Ajoutez vos images dans un dossier `images/`
2. Dans les fichiers HTML, remplacez :
```html
<!-- Ancien (placeholder) -->
<div style="...">✝️</div>

<!-- Nouveau (votre image) -->
<img src="images/votre-produit.jpg" alt="Description">
```

## 🛠️ Fonctionnalités JavaScript

- **Navigation** : Menu hamburger mobile, scroll sticky
- **Animations** : Scroll reveal, particules, effets hover
- **Filtres** : Filtrage des produits par catégorie
- **Carousel** : Témoignages avec navigation et swipe mobile
- **Formulaires** : Validation et messages de succès
- **Modals** : Détails produits (exemple fourni)

## 📊 Optimisation Mobile

Le site est conçu **mobile-first** :
- Tailles de boutons ≥ 48px (touch-friendly)
- Texte lisible ≥ 16px
- Navigation hamburger sur mobile
- Grilles adaptatives (1 col mobile → 2-4 cols desktop)
- Images optimisées avec lazy loading

## 🎯 Prochaines Étapes

### Phase 1 : Contenu
- [ ] Remplacer les images placeholder par vos vraies photos
- [ ] Personnaliser les textes et versets bibliques
- [ ] Ajouter votre logo
- [ ] Mettre à jour les informations de contact

### Phase 2 : Fonctionnalités
- [ ] Ajouter plus de produits
- [ ] Créer des modals pour chaque produit
- [ ] Intégrer Instagram feed
- [ ] Ajouter Google Analytics

### Phase 3 : E-commerce (Optionnel)
- [ ] Système de panier
- [ ] Intégration paiement (Stripe, PayPal)
- [ ] Gestion des stocks
- [ ] Comptes clients

## 🌐 Déploiement

### Hébergement Gratuit Recommandé

**Netlify (Recommandé) :**
1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier `Marque/`
3. Votre site est en ligne en quelques secondes !

**Vercel :**
1. Créez un compte sur [vercel.com](https://vercel.com)
2. Importez votre projet
3. Déploiement automatique

**GitHub Pages :**
1. Créez un repo GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans les settings

### Nom de Domaine
Pour un nom de domaine personnalisé (ex: `divinethreads.com`) :
- **Namecheap** : ~10€/an
- **OVH** : ~10€/an
- **Google Domains** : ~12€/an

## 📞 Support

Pour toute question ou personnalisation :
- Modifiez les fichiers HTML/CSS/JS selon vos besoins
- Les commentaires dans le code vous guident
- Structure claire et organisée

## 🙏 Crédits

- **Design & Développement** : Divine Threads Team
- **Fonts** : Google Fonts (Montserrat, Inter, Playfair Display)
- **Icons** : Emojis Unicode

## 📄 Licence

Ce projet est créé pour Divine Threads. Tous droits réservés.

---

**Fait avec ❤️ et foi** | Divine Threads © 2026
