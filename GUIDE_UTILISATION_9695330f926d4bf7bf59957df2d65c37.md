# 📦 Guide d'Utilisation des Archives Le Groupe SOB

## 📁 Fichiers Disponibles

### 1. `le_groupe_sob_github.tar.gz` (4.3MB) 
**🎯 Pour GitHub/Développement**
- Code source complet du projet
- Tous les composants React/TypeScript
- Configuration Tailwind et Vite
- README détaillé pour GitHub
- Fichiers de licence et .gitignore
- **Exclut:** node_modules, dist, fichiers temporaires

### 2. `le_groupe_sob_production.tar.gz` (1.8MB)
**🚀 Pour Déploiement FTP**
- Fichiers compilés prêts pour production
- Contenu du dossier `dist/` uniquement
- À uploader directement sur votre serveur
- **Contient:** HTML, CSS, JS, images optimisées

---

## 🔧 Instructions d'Utilisation

### Pour GitHub :

1. **Extraire l'archive :**
   ```bash
   tar -xzf le_groupe_sob_github.tar.gz
   cd le_groupe_sob_redesign
   ```

2. **Initialiser Git :**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Le Groupe SOB website"
   ```

3. **Créer le repository sur GitHub :**
   - Aller sur github.com
   - Créer un nouveau repository "le-groupe-sob-website"
   - Ne pas initialiser avec README (déjà inclus)

4. **Pousser vers GitHub :**
   ```bash
   git remote add origin https://github.com/VOTRE-USERNAME/le-groupe-sob-website.git
   git branch -M main
   git push -u origin main
   ```

### Pour Déploiement FTP :

1. **Extraire l'archive production :**
   ```bash
   tar -xzf le_groupe_sob_production.tar.gz
   ```

2. **Uploader via FTP :**
   - Serveur: `ftp.hostarobiz.com`
   - Utilisateur: `groupesob@legroupesob.com`
   - Port: 21
   - Uploader tout le contenu de `dist/` vers `public_html/`

---

## 📋 Structure après Extraction

### GitHub Version :
```
le_groupe_sob_redesign/
├── README.md              # Documentation complète
├── LICENSE                # Licence MIT
├── .gitignore            # Fichiers à ignorer
├── package.json          # Dépendances
├── index.html            # Point d'entrée
├── tailwind.config.ts    # Config Tailwind
├── vite.config.ts        # Config Vite
├── src/                  # Code source
│   ├── components/       # Composants React
│   ├── pages/           # Pages
│   ├── hooks/           # Hooks personnalisés
│   ├── lib/             # Utilitaires
│   └── index.css        # Design System
└── public/              # Assets statiques
    └── images/          # Images optimisées
```

### Production Version :
```
dist/
├── index.html           # Page principale
├── favicon.ico          # Icône
├── robots.txt          # SEO
├── assets/             # CSS/JS compilés
│   ├── index-[hash].css
│   └── index-[hash].js
└── images/             # Images optimisées
    ├── africa_business_*.jpeg
    ├── laboratory_equipment_*.png
    ├── pharmaceutical_quality_*.*
    └── team_professional_*.jpeg
```

---

## 🚀 Commandes de Développement

Après avoir extrait et installé :

```bash
# Installation des dépendances
npm install

# Développement local
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```

---

## 📞 Support

Si vous avez des questions :
- **Email:** info@legroupesob.com
- **Site actuel:** https://9k89c98pgm.skywork.website
- **Documentation:** Voir README.md dans l'archive GitHub

---

**✅ Prêt à utiliser !** 
Choisissez l'archive selon votre besoin : développement (GitHub) ou déploiement (Production).