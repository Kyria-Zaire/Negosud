# STIVE NEGOSUD — Diagrammes UML (soutenance CESI)

Document de référence pour la soutenance et le portfolio. Diagrammes au format Mermaid (rendu sur GitHub, GitLab, VS Code).

---

## 1. Diagramme de classes (domaine métier)

```mermaid
classDiagram
  class Famille {
    +String id
    +String nom
    +FamilleType type
    +DateTime createdAt
    +DateTime updatedAt
  }
  class Maison {
    +String id
    +String nom
    +DateTime createdAt
    +DateTime updatedAt
  }
  class Fournisseur {
    +String id
    +String nom
    +String email
    +String telephone
  }
  class Article {
    +String id
    +String reference
    +String libelle
    +Int annee
    +Decimal prixUnitaire
    +Int seuilMinimum
    +String photoUrl
  }
  class Client {
    +String id
    +String email
    +String nom
    +String adresse
  }
  class MouvementStock {
    +String id
    +Int quantite
    +TypeMouvementStock type
    +String motif
    +DateTime createdAt
  }
  class CommandeFournisseur {
    +String id
    +StatutCommandeFournisseur statut
    +DateTime createdAt
  }
  class LigneCommandeFournisseur {
    +String id
    +Int quantite
  }
  class CommandeClient {
    +String id
    +StatutCommandeClient statut
    +DateTime createdAt
  }
  class LigneCommandeClient {
    +String id
    +Int quantite
  }

  Famille "1" --> "*" Article : familleId
  Maison "1" --> "*" Article : maisonId
  Fournisseur "1" --> "*" Article : fournisseurId
  Article "1" --> "*" MouvementStock : articleId
  CommandeFournisseur "1" --> "*" LigneCommandeFournisseur : lignes
  Article "1" --> "*" LigneCommandeFournisseur : articleId
  Fournisseur "1" --> "*" CommandeFournisseur : fournisseurId
  Client "1" --> "*" CommandeClient : clientId
  CommandeClient "1" --> "*" LigneCommandeClient : lignes
  Article "1" --> "*" LigneCommandeClient : articleId
```

---

## 2. Cas d’usage (Use Case)

```mermaid
flowchart LR
  subgraph Acteurs
    A[Gérant / Employé]
    B[Client Web]
  end
  subgraph Back-office
    U1[Dashboard KPIs]
    U2[Gérer Familles / Maisons / Articles]
    U3[Inventaire et régularisation]
    U4[Commandes fournisseurs]
    U5[Marquer livrée / Réappro auto]
  end
  subgraph Site e-commerce
    U6[Consulter catalogue]
    U7[Panier et commande]
    U8[Paiement Stripe]
  end
  A --> U1
  A --> U2
  A --> U3
  A --> U4
  A --> U5
  B --> U6
  B --> U7
  B --> U8
```

---

## 3. Séquence — Commande client (e-commerce → Stripe)

```mermaid
sequenceDiagram
  participant C as Client
  participant W as Site Web (Next.js)
  participant API as API NestJS
  participant DB as PostgreSQL
  participant S as Stripe

  C->>W: Parcourt le catalogue, ajoute au panier
  C->>W: Valide panier (email, nom, adresse)
  W->>API: POST /api/commandes-clients
  API->>DB: Créer CommandeClient + Lignes
  API-->>W: { id: commandeId }
  W->>API: POST /api/checkout/session (commandeId, successUrl, cancelUrl)
  API->>DB: Charger commande + lignes
  API->>S: Créer Session Checkout (line_items)
  S-->>API: { url: checkout.stripe.com/... }
  API-->>W: { url }
  W->>C: Redirection 302 vers Stripe Checkout
  C->>S: Paiement (carte test)
  S->>C: Redirection vers /paiement/success
  C->>W: Page « Paiement réussi »
```

---

## 4. Déploiement (vue infrastructure)

```mermaid
flowchart TB
  subgraph Client
    Browser[Navigateur]
    Electron[App Electron .exe]
  end
  subgraph Hébergement
    VercelWeb[Vercel - Site e-commerce]
    VercelBO[Vercel - Back-office]
    Railway[Railway - API NestJS]
    DB[(PostgreSQL)]
  end
  subgraph Externes
    Stripe[Stripe Checkout]
  end
  Browser --> VercelWeb
  Browser --> VercelBO
  Electron --> VercelBO
  VercelWeb --> Railway
  VercelBO --> Railway
  Railway --> DB
  Railway --> Stripe
```

---

## 5. Flux réappro auto (back-office)

```mermaid
sequenceDiagram
  participant U as Employé
  participant BO as Back-office
  participant API as API NestJS
  participant DB as PostgreSQL

  U->>BO: Consulte « Articles en alerte »
  BO->>API: GET /api/articles (JWT)
  API->>DB: Articles avec stock < seuil
  API-->>BO: Liste articles
  U->>BO: Clic « Réappro auto » (article X)
  BO->>API: POST /api/commandes-fournisseurs/reappro-auto/:articleId (JWT)
  API->>DB: Créer CommandeFournisseur + Lignes
  API-->>BO: { commandeId }
  BO->>U: « Commande créée »
```

---

*Généré pour la soutenance CESI et le client Reims — STIVE NEGOSUD.*
