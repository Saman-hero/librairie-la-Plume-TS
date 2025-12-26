## ✨ Technologies utilisées

### Framework principal
- **Next.js 15** - Framework React pour la production avec App Router
- **TypeScript 5** - JavaScript typé pour plus de sécurité et de productivité
- **Tailwind CSS 4** - Framework CSS utilitaire pour un design rapide

### Composants et UI
- **shadcn/ui** - Composants accessibles et de haute qualité
- **Lucide React** - Bibliothèque d’icônes cohérente et élégante
- **Framer Motion** - Animations fluides et professionnelles
- **Next Themes** - Gestion facile du mode sombre/clair

### Formulaires & Validation
- **React Hook Form** - Formulaires performants et faciles à gérer
- **Zod** - Validation typée et sécurisée avec TypeScript

### Gestion d’état et récupération de données
- **Zustand** - Gestion d’état simple et scalable
- **TanStack Query** - Synchronisation et cache des données
- **Fetch** - Requêtes HTTP simples

### Base de données & Backend
- **Prisma** - ORM moderne et typé pour TypeScript
- **NextAuth.js** - Authentification sécurisée et prête à l’emploi

### Fonctionnalités avancées
- **TanStack Table** - Tables et datagrids flexibles
- **DND Kit** - Drag & drop moderne
- **Recharts** - Graphiques et visualisation de données
- **Sharp** - Optimisation et traitement d’images performant

---

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
bun install

# Lancer le serveur de développement
bun run dev

# Construire pour la production
bun run build

# Démarrer le serveur de production
bun start
```
Open [http://localhost:3000](http://localhost:3000) to see your application running.


## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable React components
│   └── ui/             # shadcn/ui components
├── hooks/              # Custom React hooks
└── lib/                # Utility functions and configurations
```

## 🎨 Fonctionnalités et composants

### Composants UI
- **Layout** : Card, Separator, Aspect Ratio, Panneaux redimensionnables
- **Formulaires** : Input, Textarea, Select, Checkbox, Radio Group, Switch
- **Feedback** : Alert, Toast, Progress, Skeleton
- **Navigation** : Breadcrumb, Menubar, Menu, Pagination
- **Overlay** : Dialog, Sheet, Popover, Tooltip, Hover Card
- **Affichage de données** : Badge, Avatar, Calendar

### Fonctionnalités avancées
- Tables avec tri, filtrage et pagination
- Graphiques avec Recharts
- Formulaires sécurisés avec React Hook Form + Zod

### Fonctionnalités interactives
- Animations avec Framer Motion
- Drag-and-drop (DND Kit)
- Changement de thème sombre/clair

### Backend & Intégration
- Authentification avec NextAuth.js
- Opérations sur la base de données avec Prisma
- Requêtes HTTP avec Fetch + TanStack Query
- Gestion d’état avec Zustand

### Production
- Internationalisation avec Next Intl
- Optimisation d’images avec Sharp
- Typage complet avec TypeScript + Zod
- Hooks utiles avec ReactUse

---

## 🤝 Comment commencer
1. Cloner ce dépôt  
2. Installer les dépendances  
3. Lancer le serveur de développement  
4. Construire et déployer votre projet
