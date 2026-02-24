# PRD - STIVE : Solution de Gestion de Stock, Inventaire & Vente en Ligne pour NEGOSUD

**Version** : 1.0  
**Date** : 24 février 2026  
**Auteur** : CTO + Équipe (via BMAD)  
**Statut** : Approuvé

## 1. Introduction
STIVE est une solution complète pour NEGOSUD (négociant en vins Gascogne) : back-office pour le gérant/employés + site e-commerce public.

## 2. Objectifs Business
- Réduire les erreurs de stock de 90 %
- Automatiser les réapprovisionnements
- Augmenter les ventes en ligne de 40 % (cible)
- Préparer l'ouverture à d'autres domaines (Reims/Champagne inclus)

## 3. Stakeholders
- Gérant NEGOSUD (pilote)
- Employés entrepôt
- Clients finaux (touristes + particuliers)
- Partenaires viticoles (Tariquet, Pelleheaut, Joy, Fontan, Uby + futurs Reims)

## 4. Fonctionnalités (extrait cahier des charges + bonus)

**Back-office (Jalon 1)**
- CRUD Familles, Maisons, Articles, Clients, Fournisseurs
- Gestion stock unitaire + seuils mini
- Commandes fournisseurs manuelles + auto (quand stock < seuil)
- Inventaire massif + historique mouvements
- Dashboard KPI (stock critique, CA, etc.)

**Front-office (Jalon 2)**
- Catalogue filtrable (famille, maison, année, prix)
- Fiche produit détaillée + photos
- Panier → commande (même stock insuffisant)
- Formulaire contact
- Bonus : tunnel paiement (Stripe test)

## 5. Exigences Non Fonctionnelles
- Scalabilité : 10 000 articles, 500 commandes/jour
- Sécurité : JWT, HTTPS, RGPD
- Performance : < 2s chargement catalogue
- UX : Mobile-first, thème "vin élégant"
- Maintenabilité : 90 % coverage tests, code commenté
- Déploiement : Docker + Vercel/Railway

## 6. Stack Technique (validée)
Voir section infra ci-dessus.

## 7. Roadmap (2 jalons école)
- Jalon 1 : Back-office complet (5 jours école)
- Jalon 2 : Site web + polish (3 jours école)

## 8. Risques & Hypothèses
- Hypothèse : Accès PC Windows pour Electron
- Risque : Temps limité → priorisation MoSCoW
- Mesure : BMAD + revues quotidiennes

## 9. Success Metrics
- Démo fluide jurés
- Code propre + docs Swagger
- Note > 18/20 + portfolio client Reims
