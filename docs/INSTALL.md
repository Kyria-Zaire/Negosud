# STIVE NEGOSUD — Procédure d’installation (client & production)

Document de référence pour la soutenance CESI et la livraison client Reims : installation locale, production (Docker, Vercel, Railway), et exécutable Windows.

---

## 1. Prérequis

- **Node.js** ≥ 20  
- **pnpm** 9 (`corepack enable && corepack prepare pnpm@latest --activate`)  
- **Docker** et **Docker Compose** (pour PostgreSQL et optionnellement l’API)  
- **Git** (pour cloner le dépôt)

---

## 2. Installation locale (développeur)

### 2.1 Cloner et installer

```bash
git clone <url-du-repo> stive-negosud
cd stive-negosud
pnpm install
```

### 2.2 Variables d’environnement

```bash
cp .env.example .env
```

Éditer `.env` (racine) avec au minimum :

- `DATABASE_URL` : connexion PostgreSQL (voir section Docker ci-dessous).
- `JWT_SECRET` : secret pour les tokens back-office (ex. `mon-secret-jwt-prod`).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` : identifiants de connexion back-office.
- `STRIPE_SECRET_KEY` : clé secrète Stripe (test : `sk_test_...`) pour le tunnel paiement.
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` : clé publique Stripe (test : `pk_test_...`) si usage côté web.
- `CORS_ORIGINS` : origines autorisées (ex. `http://localhost:3000,http://localhost:3002`).
- `NEXT_PUBLIC_API_URL` : URL de l’API (local : `http://localhost:3001`).

Pour les apps Next.js (web, backoffice), les variables `NEXT_PUBLIC_*` doivent être définies dans `.env` à la racine ou dans chaque app.

### 2.3 Base de données (Docker)

```bash
docker compose -f docker-compose.dev.yml up -d
pnpm db:generate
pnpm db:push
pnpm --filter @stive/database db:seed
```

Sous Windows : utiliser le port **5433** pour PostgreSQL (voir README, section Windows).

### 2.4 Build des packages partagés

```bash
pnpm --filter @stive/database build
pnpm --filter @stive/api-client build
pnpm --filter @stive/ui build
```

### 2.5 Lancer en local

- **API** : `pnpm dev:api` → http://localhost:3001 (Swagger : http://localhost:3001/api/docs)
- **Web (e-commerce)** : `pnpm dev:web` → http://localhost:3000
- **Back-office** : `pnpm dev:backoffice` → http://localhost:3002 (login : ADMIN_EMAIL / ADMIN_PASSWORD)
- **Desktop** : `pnpm dev:desktop` → fenêtre Electron (charge le back-office sur 3002)

---

## 3. Build de production (local)

- **Tout le monorepo** : `pnpm build`
- **Web uniquement** : `pnpm build:web` ou `pnpm build:web:standalone` (build Next.js standalone pour Docker/Node)
- **Desktop (.exe Windows)** : `pnpm build:desktop` → installeur dans `apps/desktop/dist/`

Lancer le web en mode production (après build) :

```bash
pnpm --filter @stive/web build
pnpm --filter @stive/web start
```

---

## 4. Déploiement production

### 4.1 API (Railway / Render / Fly.io)

- Déployer avec le **Dockerfile** de `apps/api/` ou build Node :
  - Build : `pnpm --filter @stive/api build`
  - Start : `node apps/api/dist/main` (ou via Dockerfile)
- Variables d’environnement requises : `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGINS` (URLs du web et back-office en prod), `STRIPE_SECRET_KEY`, optionnellement `API_PORT`, `API_HOST`.

### 4.2 Web e-commerce (Vercel)

- Connecter le repo (monorepo).
- **Root directory** : laisser racine.
- **Build command** : `pnpm --filter @stive/web build` (ou `pnpm build:web`)
- **Install command** : `pnpm install`
- **Output directory** : laisser par défaut (Next.js détecte `.next`).
- Variables : `NEXT_PUBLIC_API_URL` = URL de l’API en prod, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` si besoin.

### 4.3 Back-office (Vercel)

- Même principe, autre projet ou même repo :
- **Build** : `pnpm --filter @stive/backoffice build`
- Variables : `NEXT_PUBLIC_API_URL` = URL de l’API en prod.

### 4.4 Base de données (production)

- Créer une base PostgreSQL (Railway, Supabase, Neon, etc.) et définir `DATABASE_URL` sur l’API.
- Appliquer le schéma : depuis la machine de déploiement ou un job unique : `pnpm db:push` (ou `db:migrate` si vous utilisez les migrations).

---

## 5. Application desktop (.exe Windows)

- **Build** : `pnpm build:desktop` (sous Windows recommandé pour cibler NSIS).
- **Sortie** : `apps/desktop/dist/` (installeur et exécutable).
- En production packagée : l’app charge le back-office soit en `file://` (build statique copié dans l’app), soit une URL de back-office déployé (en modifiant la constante dans `apps/desktop/src/main.ts` ou via variable d’environnement si gérée).

Distribution client : fournir le fichier d’installation dans `apps/desktop/dist/` et la procédure d’installation Windows habituelle.

---

## 6. Récapitulatif des commandes finales

| Action | Commande |
|--------|----------|
| Install deps | `pnpm install` |
| Générer Prisma | `pnpm db:generate` |
| Appliquer schéma | `pnpm db:push` |
| Données de démo | `pnpm --filter @stive/database db:seed` |
| Build web | `pnpm build:web` ou `pnpm build:web:standalone` |
| Build desktop | `pnpm build:desktop` |
| Build tout | `pnpm build` |
| Lancer API | `pnpm dev:api` |
| Lancer web | `pnpm dev:web` |
| Lancer back-office | `pnpm dev:backoffice` |
| Lancer desktop | `pnpm dev:desktop` |

---

*Document livré avec le projet STIVE NEGOSUD — CESI / Client Reims.*
