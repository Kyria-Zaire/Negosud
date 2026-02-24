# STIVE NEGOSUD — Script de démo (8 min)

Script pour une démo fluide : back-office → site e-commerce → paiement Stripe (mode test). À préparer avant la soutenance (API + web + back-office + Stripe configurés).

---

## Préparation (avant la démo)

1. **Lancer les services**
   - PostgreSQL (Docker) : `docker compose -f docker-compose.dev.yml up -d`
   - API : `pnpm dev:api` (port 3001)
   - Web : `pnpm dev:web` (port 3000)
   - Back-office : `pnpm dev:backoffice` (port 3002)

2. **Vérifier**
   - Données de démo : `pnpm --filter @stive/database db:seed` (si base vide)
   - Stripe : dans `.env`, `STRIPE_SECRET_KEY` et `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (clés test)

3. **Ouvrir dans le navigateur**
   - Back-office : http://localhost:3002
   - Site e-commerce : http://localhost:3000
   - (Optionnel) Swagger : http://localhost:3001/api/docs

---

## Déroulé (8 min)

### 1. Back-office — Connexion et dashboard (1 min)

- Aller sur http://localhost:3002
- Si non connecté : redirection vers `/login`
- Se connecter : **admin@negosud.local** / **admin123** (ou valeurs de `ADMIN_EMAIL` / `ADMIN_PASSWORD`)
- Montrer le **tableau de bord** : KPIs (articles en alerte, commandes fournisseurs en attente, valeur stock total)

### 2. Back-office — Stock bas et réappro auto (2 min)

- Aller dans **Articles** (ou **Commandes fournisseurs** si la section « Articles en alerte » y est)
- Repérer un **article en alerte** (stock &lt; seuil) ou en créer un en régularisant à la baisse (Inventaire → Régularisation)
- Aller dans **Commandes fournisseurs**
- Dans la section « Articles en alerte », cliquer sur **Réappro auto** pour un article
- Vérifier qu’une **nouvelle commande fournisseur** apparaît (statut Brouillon ou En attente)
- (Optionnel) **Inventaire** → Régularisation de stock : choisir un article, quantité, motif → Enregistrer

### 3. Site e-commerce — Catalogue et panier (2 min)

- Ouvrir http://localhost:3000 (nouvel onglet)
- Parcourir le **catalogue** (famille, maison, prix si filtres présents)
- **Ajouter au panier** plusieurs articles (icône panier ou bouton)
- Ouvrir le **panier** (drawer ou page panier)
- Vérifier les quantités et le total

### 4. Commande client et paiement Stripe (3 min)

- Cliquer sur **Commander** / **Valider le panier**
- Remplir : **email**, **nom**, **adresse** (ex. client@test.fr, Dupont, 1 rue de Reims)
- Valider la commande
- **Redirection automatique** vers Stripe Checkout (tunnel de paiement)
- Utiliser une **carte de test** : `4242 4242 4242 4242`, date future, CVC quelconque
- Valider le paiement sur Stripe
- **Retour** sur le site : page **/paiement/success** (« Paiement réussi »)
- Montrer le lien « Retour au catalogue »

**Variante annulation** : depuis le panier, refaire une commande puis sur Stripe cliquer « Retour » → page **/paiement/cancel** (« Paiement annulé »)

---

## Points à souligner (oral)

- **Réappro auto** : un clic crée une commande fournisseur à partir du seuil et du fournisseur de l’article.
- **Stock calculé** : le stock affiché est la somme des mouvements (entrées, sorties, ajustements).
- **Sécurité back-office** : toutes les routes back-office (API) sont protégées par JWT ; le site web (catalogue, commande, paiement) reste public.
- **Stripe** : tunnel hébergé par Stripe ; en prod, remplacer par les clés live et configurer les webhooks si besoin.

---

**Durée totale** : environ 8 minutes. Ajuster le temps sur chaque bloc selon le temps imparti.
