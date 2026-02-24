/**
 * Seed STIVE - Données réalistes NEGOSUD + préparation Reims
 * Domaines : Tariquet, Pelleheaut, Joy, Fontan, Uby (Gascogne) + 2 Champagnes (Reims)
 * À exécuter après db:push ou db:migrate : pnpm db:seed
 * On charge le client depuis la racine du monorepo (schema output) pour éviter client pnpm stale.
 */
import { PrismaClient, FamilleType } from "../../../node_modules/.prisma/client";

const prisma = new PrismaClient();

const FAMILLES = [
  { id: "seed-famille-blanc", nom: "Vins blancs", type: FamilleType.BLANC as FamilleType },
  { id: "seed-famille-rouge", nom: "Vins rouges", type: FamilleType.ROUGE as FamilleType },
  { id: "seed-famille-rose", nom: "Vins rosés", type: FamilleType.ROSE as FamilleType },
  { id: "seed-famille-bulles", nom: "Bulles / Champagne", type: FamilleType.BULLES as FamilleType },
];

const MAISONS = [
  { id: "seed-maison-tariquet", nom: "Tariquet" },
  { id: "seed-maison-pelleheaut", nom: "Pelleheaut" },
  { id: "seed-maison-joy", nom: "Joy" },
  { id: "seed-maison-fontan", nom: "Fontan" },
  { id: "seed-maison-uby", nom: "Uby" },
  { id: "seed-maison-champagne1", nom: "Champagne Reims (futur)" },
  { id: "seed-maison-champagne2", nom: "Maison Reims (futur)" },
];

const FOURNISSEURS = [
  { id: "seed-fournisseur-negosud", nom: "NEGOSUD fournisseur", email: "contact@negosud.local", telephone: "+33562000000" },
];

// Photos Unsplash : vignoble Gascogne / Tariquet, champagne Reims (mots-clés libres d'usage)
const ARTICLES = [
  { reference: "TAR-BLANC-2023", libelle: "Côtes de Gascogne Blanc", annee: 2023, prixUnitaire: 6.9, prixCarton: 41.4, seuilMinimum: 10, familleId: "seed-famille-blanc", maisonId: "seed-maison-tariquet", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400" },
  { reference: "TAR-ROSE-2023", libelle: "Côtes de Gascogne Rosé", annee: 2023, prixUnitaire: 6.9, prixCarton: 41.4, seuilMinimum: 10, familleId: "seed-famille-rose", maisonId: "seed-maison-tariquet", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400" },
  { reference: "PEL-BLANC-2022", libelle: "Côtes de Gascogne Chardonnay", annee: 2022, prixUnitaire: 8.2, prixCarton: 49.2, seuilMinimum: 5, familleId: "seed-famille-blanc", maisonId: "seed-maison-pelleheaut", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400" },
  { reference: "JOY-ROUGE-2021", libelle: "Madiran AOP", annee: 2021, prixUnitaire: 12.5, prixCarton: 75, seuilMinimum: 8, familleId: "seed-famille-rouge", maisonId: "seed-maison-joy", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400" },
  { reference: "FON-BLANC-2023", libelle: "Pacherenc Sec", annee: 2023, prixUnitaire: 9.8, prixCarton: 58.8, seuilMinimum: 6, familleId: "seed-famille-blanc", maisonId: "seed-maison-fontan", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400" },
  { reference: "UBY-ROSE-2023", libelle: "Côtes du Gers Rosé", annee: 2023, prixUnitaire: 5.9, prixCarton: 35.4, seuilMinimum: 15, familleId: "seed-famille-rose", maisonId: "seed-maison-uby", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400" },
  { reference: "UBY-BLANC-2023", libelle: "Blanc Sec Uby", annee: 2023, prixUnitaire: 5.5, prixCarton: 33, seuilMinimum: 15, familleId: "seed-famille-blanc", maisonId: "seed-maison-uby", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400" },
  { reference: "CHAMP-BRUT-REIMS", libelle: "Champagne Brut Réserve (futur client Reims)", annee: 2022, prixUnitaire: 28, prixCarton: 168, seuilMinimum: 5, familleId: "seed-famille-bulles", maisonId: "seed-maison-champagne1", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400" },
  { reference: "CHAMP-ROSE-REIMS", libelle: "Champagne Rosé (futur client Reims)", annee: 2021, prixUnitaire: 35, prixCarton: 210, seuilMinimum: 3, familleId: "seed-famille-bulles", maisonId: "seed-maison-champagne2", fournisseurId: "seed-fournisseur-negosud", photoUrl: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400" },
];

async function main() {
  for (const f of FAMILLES) {
    await prisma.famille.upsert({
      where: { id: f.id },
      update: { nom: f.nom, type: f.type },
      create: f,
    });
  }
  for (const m of MAISONS) {
    await prisma.maison.upsert({
      where: { id: m.id },
      update: { nom: m.nom },
      create: m,
    });
  }
  for (const f of FOURNISSEURS) {
    await prisma.fournisseur.upsert({
      where: { id: f.id },
      update: { nom: f.nom, email: f.email, telephone: f.telephone },
      create: f,
    });
  }
  for (const a of ARTICLES) {
    const { familleId, maisonId, fournisseurId, ...rest } = a;
    await prisma.article.upsert({
      where: { reference: a.reference },
      update: {
        ...rest,
        famille: { connect: { id: familleId } },
        maison: { connect: { id: maisonId } },
        fournisseur: { connect: { id: fournisseurId } },
      },
      create: {
        ...rest,
        familleId,
        maisonId,
        fournisseurId,
      },
    });
  }
  console.log("Seed OK: familles, maisons, fournisseurs, articles (NEGOSUD + Reims)");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
