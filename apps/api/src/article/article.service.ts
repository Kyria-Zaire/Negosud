import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  Article,
  Prisma,
  TypeMouvementStock,
  StatutCommandeFournisseur,
} from '@stive/database';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

/** Article avec stock calculé (SUM mouvements) — currentStock exposé en JSON pour le back-office. */
export interface ArticleWithStock extends Article {
  stock: number;
  currentStock: number;
}

/** Convertit les champs Decimal Prisma en number pour sérialisation JSON (évite 500). */
function decimalToNumber(v: unknown): number {
  if (v == null) return 0;
  if (typeof v === 'number' && !Number.isNaN(v)) return v;
  if (typeof v === 'object' && v !== null && 'toNumber' in v && typeof (v as { toNumber: () => number }).toNumber === 'function') {
    return (v as { toNumber: () => number }).toNumber();
  }
  return Number(v);
}

function toPlainArticle<T extends Record<string, unknown>>(row: T): T {
  const out = { ...row } as Record<string, unknown>;
  if ('prixUnitaire' in row) out.prixUnitaire = decimalToNumber(row.prixUnitaire);
  if ('prixCarton' in row && row.prixCarton != null) out.prixCarton = decimalToNumber(row.prixCarton);
  return out as T;
}

/**
 * Service métier Article : CRUD, mouvements de stock, réappro auto (skeleton).
 */
@Injectable()
export class ArticleService {
  constructor(private readonly prisma: PrismaService) {}

  /** Calcule le stock actuel d'un article (entrées - sorties). */
  private async getStock(articleId: string): Promise<number> {
    const mouvements = await this.prisma.mouvementStock.findMany({
      where: { articleId },
      select: { quantite: true, type: true },
    });
    let stock = 0;
    for (const m of mouvements) {
      if (m.type === TypeMouvementStock.ENTREE || m.type === TypeMouvementStock.INVENTAIRE || m.type === TypeMouvementStock.AJUSTEMENT) {
        stock += m.quantite;
      } else {
        stock -= m.quantite;
      }
    }
    return stock;
  }

  /** Map Article + stock pour réponse API (stock = currentStock). Decimal → number pour JSON. */
  private async toArticleWithStock(article: Article): Promise<ArticleWithStock> {
    const stock = await this.getStock(article.id);
    return toPlainArticle({ ...article, stock, currentStock: stock }) as ArticleWithStock;
  }

  async create(dto: CreateArticleDto): Promise<Article> {
    const data: Prisma.ArticleCreateInput = {
      reference: dto.reference,
      libelle: dto.libelle,
      annee: dto.annee,
      prixUnitaire: dto.prixUnitaire,
      prixCarton: dto.prixCarton ?? undefined,
      seuilMinimum: dto.seuilMinimum,
      photoUrl: dto.photoUrl,
      famille: { connect: { id: dto.familleId } },
      maison: { connect: { id: dto.maisonId } },
      fournisseur: { connect: { id: dto.fournisseurId } },
    };
    return this.prisma.article.create({ data });
  }

  async findAll(): Promise<ArticleWithStock[]> {
    const articles = await this.prisma.article.findMany({
      orderBy: { reference: 'asc' },
      include: {
        famille: { select: { id: true, nom: true } },
        maison: { select: { id: true, nom: true } },
        fournisseur: { select: { id: true, nom: true } },
      },
    });
    return Promise.all(
      articles.map(async (a) => {
        const stock = await this.getStock(a.id);
        return toPlainArticle({ ...a, stock, currentStock: stock }) as ArticleWithStock & typeof a;
      }),
    );
  }

  async findOne(id: string): Promise<ArticleWithStock> {
    const article = await this.prisma.article.findUnique({
      where: { id },
      include: {
        famille: true,
        maison: true,
        fournisseur: true,
      },
    });
    if (!article) {
      throw new NotFoundException(`Article avec id "${id}" introuvable`);
    }
    return this.toArticleWithStock(article);
  }

  async update(id: string, dto: UpdateArticleDto): Promise<Article> {
    await this.findOne(id);
    const data: Prisma.ArticleUpdateInput = {};
    if (dto.reference != null) data.reference = dto.reference;
    if (dto.libelle != null) data.libelle = dto.libelle;
    if (dto.annee != null) data.annee = dto.annee;
    if (dto.prixUnitaire != null) data.prixUnitaire = dto.prixUnitaire;
    if (dto.prixCarton != null) data.prixCarton = dto.prixCarton;
    if (dto.seuilMinimum != null) data.seuilMinimum = dto.seuilMinimum;
    if (dto.photoUrl != null) data.photoUrl = dto.photoUrl;
    if (dto.familleId != null) data.famille = { connect: { id: dto.familleId } };
    if (dto.maisonId != null) data.maison = { connect: { id: dto.maisonId } };
    if (dto.fournisseurId != null) data.fournisseur = { connect: { id: dto.fournisseurId } };
    return this.prisma.article.update({ where: { id }, data });
  }

  async remove(id: string): Promise<{ id: string }> {
    await this.findOne(id);
    await this.prisma.article.delete({ where: { id } });
    return { id };
  }

  /**
   * Enregistre un mouvement de stock (entrée, sortie, inventaire, ajustement) et crée le MouvementStock.
   */
  async updateStock(
    articleId: string,
    quantite: number,
    type: 'ENTREE' | 'SORTIE' | 'INVENTAIRE' | 'AJUSTEMENT',
    motif?: string,
  ) {
    const article = await this.prisma.article.findUnique({ where: { id: articleId } });
    if (!article) {
      throw new NotFoundException(`Article avec id "${articleId}" introuvable`);
    }
    const typeEnum = type as TypeMouvementStock;
    await this.prisma.mouvementStock.create({
      data: {
        articleId,
        quantite,
        type: typeEnum,
        motif: motif ?? null,
      },
    });
    const newStock = await this.getStock(articleId);
    return { articleId, type, quantite, stock: newStock, currentStock: newStock };
  }

  /**
   * Skeleton : si stock < seuilMinimum, crée une CommandeFournisseur EN_ATTENTE
   * avec une ligne (quantité = seuilMinimum * 2) pour cet article.
   */
  async checkAndCreateReapproAuto(articleId: string) {
    const article = await this.prisma.article.findUnique({
      where: { id: articleId },
      include: { fournisseur: true },
    });
    if (!article) {
      throw new NotFoundException(`Article avec id "${articleId}" introuvable`);
    }
    const stock = await this.getStock(articleId);
    if (stock >= article.seuilMinimum) {
      return { created: false, message: 'Stock au-dessus du seuil, pas de réappro' };
    }
    const quantite = article.seuilMinimum * 2;
    const commande = await this.prisma.commandeFournisseur.create({
      data: {
        fournisseurId: article.fournisseurId,
        statut: StatutCommandeFournisseur.EN_ATTENTE,
        lignes: {
          create: [
            {
              articleId: article.id,
              quantite,
              prixUnitaire: article.prixUnitaire,
            },
          ],
        },
      },
      include: { lignes: true },
    });
    return {
      created: true,
      commandeId: commande.id,
      quantite,
      message: `Commande fournisseur ${commande.id} créée (EN_ATTENTE), quantité ${quantite}`,
    };
  }
}
