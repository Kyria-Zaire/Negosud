# STIVE — Gestion de stock, inventaire & vente en ligne NEGOSUD

Solution complète pour NEGOSUD (négociant vins Gascogne) : **back-office** (gérant/employés) + **site e-commerce** public.  
Stack : **NestJS 11**, **Next.js 15**, **Electron**, **Prisma**, **PostgreSQL**, **Turborepo**, **pnpm**.

---

## Prérequis

- **Node.js** ≥ 20  
- **pnpm** 9 (ou `corepack enable && corepack prepare pnpm@latest --activate`)  
- **Docker** et **Docker Compose** (pour PostgreSQL et optionnellement l’API)

---

## Commandes rapides

```bash
# Build
pnpm build:web          # ou pnpm build:web:standalone
pnpm build:desktop      # .exe Windows
pnpm build              # tout le monorepo

# Dev
pnpm dev:api            # API 3001
pnpm dev:web            # E-commerce 3000
pnpm dev:backoffice     # Back-office 3002
pnpm dev:desktop        # Electron (charge back-office)
```

---

## Installation

```bash
# Cloner (ou déjà dans le repo)
cd stive-negosud

# Installer les dépendances
pnpm install

# Copier l’environnement
cp .env.example .env
# Éditer .env : DATABASE_URL, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, CORS_ORIGINS, NEXT_PUBLIC_API_URL

# Générer le client Prisma
pnpm db:generate

# Build des packages partagés (pour web/backoffice)
pnpm --filter @stive/database build
pnpm --filter @stive/api-client build
pnpm --filter @stive/ui build
```

**Build application desktop (Electron .exe)**  
Génération de l’installeur Windows (après avoir lancé back-office + API pour tester en dev avec `pnpm dev:desktop`) :

```bash
pnpm build:desktop
# → Sortie : apps/desktop/dist/
```

---

## Lancer en local

### Option A : PostgreSQL via Docker, API et apps en local (recommandé pour le dev)

```bash
# Démarrer uniquement PostgreSQL
docker compose -f docker-compose.dev.yml up -d

# Appliquer le schéma (première fois)
pnpm db:push

# (Optionnel) Données de démo
pnpm --filter @stive/database db:seed

# Lancer l’API (mode watch)
pnpm dev:api
# → API : http://localhost:3001
# → Swagger : http://localhost:3001/api/docs

# Dans un autre terminal : site e-commerce
pnpm dev:web
# → http://localhost:3000

# Dans un autre terminal : back-office
pnpm dev:backoffice
# → http://localhost:3002 — Familles / Maisons / Articles
```

### Option B : Tout en Docker (PostgreSQL + API)

```bash
docker compose up -d
# PostgreSQL : port hôte 5433 (conteneur 5432)
# API : http://localhost:3001
# (Web et back-office à lancer en local avec pnpm dev:web / pnpm dev:backoffice)
```

### WINDOWS TROUBLESHOOTING (P1000, conflit port 5432)

Sous Windows, le moteur Prisma peut échouer à s’authentifier vers PostgreSQL dans Docker. Connexion Prisma depuis l’hôte vers le conteneur peut échouer (P1000).

**Solution retenue (port 5433)**  
- Les Compose mappent le conteneur sur **5433:5432** (host:container).  
- Dans `.env` (et `.env.example`) :  
  `DATABASE_URL="postgresql://stive:stive_secret@127.0.0.1:5433/stive?schema=public"`  
- Aucun conflit avec un éventuel PostgreSQL local sur 5432.

**Étapes recommandées**

1. **Arrêter le service PostgreSQL local** (si installé)  
   - `Win + R` → `services.msc` → chercher **PostgreSQL** → Arrêter (ou désactiver au démarrage).

2. **Utiliser le port 5433**  
   - Copier `.env.example` vers `.env`.  
   - Vérifier que `DATABASE_URL` pointe sur `127.0.0.1:5433`.

3. **Re-setup base propre** (après modification de `.env`)  
   ```bash
   docker compose -f docker-compose.dev.yml down -v
   docker compose -f docker-compose.dev.yml up -d
   pnpm db:push
   pnpm --filter @stive/database db:seed
   ```

4. **Option backup (Docker Desktop)**  
   - Si besoin depuis un autre conteneur :  
     `host.docker.internal:5433` (au lieu de `localhost`).

### Option C : Tout en local sans Docker

Créer une base PostgreSQL (locale ou distante), mettre à jour `DATABASE_URL` dans `.env`, puis :

```bash
pnpm db:push
pnpm dev:api
pnpm dev:web    # autre terminal
pnpm dev:backoffice  # autre terminal
```

---

## Fonctionnalités Back-office implémentées (Jalon 1)

Le back-office (Next.js 15, `apps/backoffice`, port 3002) couvre le cœur métier pour la soutenance CESI et le client Reims :

- **Dashboard** : KPIs (articles en alerte stock, commandes fournisseurs en attente, valeur stock total).
- **Référentiels** : Familles, Maisons, Articles (avec stock calculé et seuil).
- **Inventaire** : liste des mouvements de stock ; formulaire « Régularisation stock » (POST mouvement type AJUSTEMENT).
- **Commandes fournisseurs** : liste des commandes ; bouton « Marquer livrée » (passage en RECUE + création des entrées de stock) ; section « Articles en alerte » avec bouton « Réappro auto » par article (création d’une commande fournisseur si stock &lt; seuil).
- **Clients** : CRUD basique (à approfondir en Jalon 2).

API associée : Swagger sur `http://localhost:3001/api/docs` (MouvementStock, CommandeFournisseur, Dashboard KPIs, etc.).

---

## Commandes utiles

| Commande | Description |
|----------|-------------|
| `pnpm dev` | Lance toutes les apps en mode dev (turbo) |
| `pnpm dev:api` | API NestJS (port 3001) |
| `pnpm dev:web` | Site e-commerce Next.js (port 3000) |
| `pnpm dev:backoffice` | Back-office Next.js (port 3002) |
| `pnpm dev:desktop` | App Electron (charge le back-office sur 3002) |
| `pnpm build` | Build de tout le monorepo |
| `pnpm build:web` | Build site e-commerce (Next.js standalone) |
| `pnpm build:web:standalone` | Idem (alias pour déploiement Docker/Node) |
| `pnpm build:desktop` | Build .exe Electron (installeur Windows) |
| `pnpm lint` | Lint |
| `pnpm test` | Tests |
| `pnpm db:generate` | Génère le client Prisma |
| `pnpm db:push` | Pousse le schéma Prisma (sans migrations) |
| `pnpm db:migrate` | Crée/applique les migrations |
| `pnpm db:studio` | Ouvre Prisma Studio |
| `pnpm db:reset` | Reset base + réapplique les migrations (force) |

---

## Structure du monorepo

```
stive-negosud/
├── apps/
│   ├── api/           # NestJS 11 — API REST (Swagger, JWT, Prisma)
│   ├── web/           # Next.js 15 — site e-commerce public (Tailwind, catalogue, panier, commande)
│   ├── backoffice/    # Next.js 15 — back-office gestion (login JWT)
│   └── desktop/       # Electron — client lourd Windows (charge back-office)
├── packages/
│   ├── database/      # Prisma schema + client partagé
│   ├── api-client/     # Client Axios partagé (baseURL depuis env)
│   └── ui/            # Composants partagés (CardProduit, FiltreSidebar, PanierDrawer)
├── docs/              # PRD, BMAD, MCD
├── docker-compose.yml
├── docker-compose.dev.yml
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

---

## Déploiement

- **Web (e-commerce)** : **Vercel** — root du repo, build command `pnpm --filter @stive/web build`, install `pnpm install`. Variables d’environnement : `NEXT_PUBLIC_API_URL` = URL de l’API en prod. Output Next.js : `standalone` (config dans `apps/web/next.config.ts`).  
- **API** : **Railway** (ou Render, Fly.io) — déployer avec le `Dockerfile` de `apps/api/` ou build Node (`pnpm --filter @stive/api build`). Variables : `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGINS` (inclure l’URL du site web et du back-office en prod), `ADMIN_EMAIL`, `ADMIN_PASSWORD`.  
- **Back-office** : Vercel (autre projet ou même repo, directory `apps/backoffice`). Variables : `NEXT_PUBLIC_API_URL`.  
- **Electron .exe** : build local avec `pnpm build:desktop` ; distribuer le fichier dans `apps/desktop/dist/` (installeur NSIS). En prod, le desktop peut pointer vers l’URL du back-office déployé via la variable d’environnement `BACKOFFICE_URL`.

---

## Innovations (démo CESI / client Reims)

- **Réappro automatique** : bouton « Réappro auto » par article en alerte (stock &lt; seuil) ; création d’une commande fournisseur depuis le back-office.  
- **Stock calculé** : le stock affiché (catalogue, back-office) est la somme des mouvements (entrées / sorties / inventaire / ajustement), pas un champ dénormalisé.  
- **Dashboard KPI** : articles en alerte, commandes fournisseurs en attente, valeur totale du stock — requêtes optimisées (pas de N+1).  
- **E-commerce Jalon 2** : catalogue avec filtres (famille, maison, année, prix), panier, commande client (API `POST /api/commandes-clients`), email de confirmation (placeholder).  
- **Desktop Windows** : application Electron chargeant le back-office ; menu Fichier / Stock / Commandes / Inventaire ; build `.exe` avec electron-builder.

---

## Documentation

- [PRD STIVE](docs/PRD-STIVE.md)  
- [Méthode BMAD](docs/BMAD-STIVE.md)  
- API : Swagger disponible sur `/api/docs` quand l’API tourne.

---

## Soutenance & Portfolio (CESI / Client Reims)

Documentation livrée pour la soutenance et la démo client :

- **[UML.md](docs/UML.md)** — Diagrammes Mermaid : classes, cas d’usage, séquence « Commande client », déploiement, réappro auto.
- **[PRESENTATION.md](docs/PRESENTATION.md)** — Structure de présentation 20 min : intro, brainstorming, architecture, démo live, innovations, bilan, Q&R.
- **[INSTALL.md](docs/INSTALL.md)** — Procédure complète : installation locale, build (web standalone, desktop .exe), déploiement (Docker, Vercel, Railway).
- **[demo-flow.md](docs/demo-flow.md)** — Script de démo 8 min : stock bas → réappro auto → commande web → paiement Stripe test.

---

## Licence

Projet CESI / NEGOSUD — usage interne et démo.
