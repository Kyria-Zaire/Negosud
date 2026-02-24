# STIVE NEGOSUD — Structure de présentation (soutenance 20 min)

Structure type PowerPoint / Google Slides pour une soutenance CESI (note maximale) et démo client Reims.

---

## 1. Introduction (2 min)

- **Titre** : STIVE — Gestion de stock, inventaire & vente en ligne pour NEGOSUD.
- **Contexte** : Négociant vins (Gascogne / Reims), besoin d’un back-office (gérant/employés) et d’un site e-commerce public.
- **Objectifs** : Jalon 1 & 2 — référentiels, inventaire, commandes fournisseurs, catalogue, panier, commande client, paiement Stripe, application desktop Windows.
- **Équipe / rôle** : [Nom], CESI, projet STIVE NEGOSUD.

---

## 2. Brainstorming & cadrage (2 min)

- **Besoin client** : centraliser stock, commandes fournisseurs, ventes en ligne.
- **Contraintes** : Windows en production (Electron), déploiement cloud (Vercel, Railway), sécurité back-office (JWT).
- **Choix** : Monorepo Turborepo (NestJS + Next.js 15 + Electron), Prisma/PostgreSQL, Stripe pour le paiement.

---

## 3. Architecture (3 min)

- **Schéma global** : API (3001), Web (3000), Back-office (3002), Desktop (Electron).
- **Stack** : NestJS 11, Next.js 15 (App Router), Electron, Prisma, PostgreSQL, pnpm, Turborepo.
- **Diagramme de déploiement** : Vercel (web + back-office), Railway (API + DB), Stripe, .exe Windows.
- **Sécurité** : JWT sur toutes les routes back-office (sauf login), cookie + localStorage, guard global API.

---

## 4. Démo live (8 min)

- **Back-office** (3 min)  
  - Connexion (admin@negosud.local / admin123).  
  - Dashboard (KPIs : articles en alerte, commandes en attente, valeur stock).  
  - Articles en alerte → « Réappro auto » → création commande fournisseur.  
  - Inventaire → régularisation stock (ajustement).  
  - Commandes fournisseurs → « Marquer livrée ».

- **Site e-commerce** (3 min)  
  - Catalogue, filtres (famille, maison, prix).  
  - Ajout au panier, panier latéral.  
  - Validation commande (email, nom, adresse).  
  - Redirection Stripe Checkout (carte test 4242…).  
  - Retour /paiement/success.

- **Desktop** (1 min)  
  - Lancement .exe (ou `pnpm dev:desktop`) → fenêtre back-office.  
  - Montrer que l’app est autonome (client lourd Windows).

- **API / Swagger** (1 min)  
  - Ouvrir `http://localhost:3001/api/docs`, montrer les endpoints (auth, articles, commandes, checkout).

---

## 5. Innovations & technique (2 min)

- **Réappro automatique** : un clic par article en alerte → création commande fournisseur.
- **Stock calculé** : somme des mouvements (entrées, sorties, ajustements), pas de champ dénormalisé.
- **Stripe Checkout** : tunnel paiement sécurisé, succès/annulation, clés en .env.
- **Build standalone** : Next.js `output: 'standalone'` pour Docker/Vercel/Node.
- **Sécurité back-office** : guard JWT global, routes publiques whitelistées (catalogue, commande client, checkout).

---

## 6. Bilan & suite (2 min)

- **Livrable** : code (monorepo), docs (PRD, BMAD, UML, INSTALL), démo 8 min (demo-flow.md), .exe, lien Vercel.
- **Limites** : démo Stripe en mode test ; production = variables d’environnement et déploiement client.
- **Pistes** : notifications (email confirmations), multi-entrepôt, reporting avancé.

---

## 7. Questions / Réponses (1 min)

- Prévoir 2–3 questions types : rôle du JWT, différence back-office / web, choix Stripe, déploiement Windows.

---

**Durée totale** : ~20 min (ajuster selon le temps alloué).  
**Support** : partager l’écran pour la démo ; avoir l’API + web + back-office + Stripe configurés à l’avance.
