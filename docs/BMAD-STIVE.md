# Méthode BMAD pour STIVE (Breakthrough Method for Agile AI-Driven Development)

## Pourquoi BMAD ?
On passe du vibe coding chaotique à une vraie équipe d'ingénieurs IA (Analyst, PM, Architect, Dev, QA, DevOps).  
Résultat : code scalable, docs pro, présentation jurés qui claque.

## Rôles IA que tu vas utiliser (dans Cursor/Claude)
- **Analyst** → clarifie les besoins
- **Product Manager** → génère/maintient le PRD
- **Architect** → choix tech + infra + patterns
- **Tech Lead / Senior Dev** → code propre + best practices
- **DevOps** → Docker, CI/CD, déploiement
- **QA** → tests unitaires + review
- **Scrum Master** → user stories + backlog

## Workflow BMAD que nous suivrons (4 phases)
1. **Analysis & Planning** → PRD + backlog (déjà fait)
2. **Solutioning / Architecture** → infra + MCD + dossiers (aujourd'hui)
3. **Implementation** → feature par feature (avec stories)
4. **Review & Deploy** → tests + Docker + Vercel

## Structure dossiers recommandée (à créer)

```
stive-negosud/
├── docs/                    # PRD, BMAD, MCD, specs
│   ├── PRD-STIVE.md
│   ├── BMAD-STIVE.md
│   └── MCD-STIVE.md         # (à venir)
├── api/                     # Backend (Node/Express ou Fastify)
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   └── Dockerfile
├── backoffice/              # App gestion (React/Vite ou Next)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── Dockerfile (optionnel)
├── web/                     # Site e-commerce public (Next.js ou React)
│   ├── src/
│   │   ├── components/
│   │   ├── app/ ou pages/
│   │   ├── lib/
│   │   └── ...
│   ├── package.json
│   └── Dockerfile (optionnel)
├── docker-compose.yml       # API + DB + (optionnel) backoffice/web
├── .github/
│   └── workflows/           # CI/CD (optionnel)
├── package.json             # Monorepo root (optionnel, npm workspaces / pnpm)
└── README.md
```

**Variante monorepo** : un seul `package.json` à la racine avec workspaces (`api`, `backoffice`, `web`) et scripts `npm run dev:api`, `npm run dev:web`, etc.

**Note** : Adapter les noms (`api` vs `server`, `web` vs `frontend`) selon la stack validée dans le PRD.
