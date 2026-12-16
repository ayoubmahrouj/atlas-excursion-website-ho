# Atlas Excursion Tours — Site + CMS (Administration)

Site vitrine pour **Atlas Excursion Tours** (transport VIP et excursions privées à Marrakech)
avec un espace d'administration complet (`/admin`) pour gérer le contenu sans toucher au code.

## Fonctionnalités

### Site public
- Page d'accueil bilingue **FR / EN** (basculer la langue modifie les textes)
- Hero, chiffres clés, excursions avec galeries d'images, tarifs détaillés, avis clients, contact
- Boutons WhatsApp avec messages pré-remplis
- Contenu **100 % dynamique** : tout est lu depuis `data/content.json` et `data/uploads`

### Administration (`/admin`)
- **Connexion sécurisée** (email + mot de passe, cookie de session signé HMAC)
- **Tableau de bord** : statistiques et accès rapides
- **Excursions** : ajouter / modifier / supprimer, réordonner, masquer ou publier
  - Nom et description en **FR et EN**
  - Prix « à partir de »
  - **Gestion des photos** : upload multiple, suppression, réordonnancement, URL externe
- **Tarifs** : catégories, services, prix, textes de la section
- **Avis clients** : témoignages, notes, textes FR/EN
- **Paramètres** : marque, WhatsApp, téléphone, email, Instagram, localisation, textes du hero,
  chiffres clés, en-têtes de sections, logo et images de fond

## Démarrage local

```bash
npm install
cp .env.example .env.local   # puis modifiez les valeurs
npm run dev
```

- Site : http://localhost:3000
- Administration : http://localhost:3000/admin
- Identifiants par défaut (si aucune variable d'environnement) :
  - Email : `admin@atlasexcursion.com`
  - Mot de passe : `atlas2026`

> ⚠️ Changez impérativement `ADMIN_EMAIL`, `ADMIN_PASSWORD` et `SESSION_SECRET` avant la mise en ligne.

## Production

```bash
npm run build
npm start
```

### Où sont stockées les données ?
- Contenu : `data/content.json` (fichier JSON lisible)
- Images uploadées : `data/uploads/` (servies via la route `/uploads/[nom]`)

> **Important pour Vercel** : le système de fichiers y est éphémère ; les modifications faites
> depuis `/admin` ne persistent pas sur Vercel sans stockage externe. Pour une administration
> persistante, hébergez le site sur un serveur/VPS (Node.js) ou remplacez le stockage par
> Vercel Blob + Vercel KV / Supabase.

## Sécurité

- Mots de passe et clé de session configurables par variables d'environnement
- Cookie `httpOnly` signé HMAC-SHA256, expiration 7 jours
- Toutes les actions d'administration vérifient la session côté serveur
- Upload limité aux images (15 Mo max par fichier)

## Structure utile

```
app/
  page.tsx                 # page d'accueil (lit data/content.json)
  admin/login/             # connexion
  admin/(panel)/           # tableau de bord, excursions, tarifs, avis, paramètres
  api/admin/upload/        # upload d'images
components/                # composants du site + components/admin
lib/
  content.ts               # lecture / écriture du contenu JSON
  content-types.ts         # types partagés
  auth.ts                  # sessions & identifiants
  admin-actions.ts         # server actions (sauvegardes)
  language-context.tsx     # langue FR/EN + contenu
data/content.json          # tout le contenu du site
```
