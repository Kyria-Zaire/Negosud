import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MouvementStock } from '@stive/database';
import { CreateMouvementStockDto } from './dto/create-mouvement-stock.dto';

/**
 * Service mouvements de stock (inventaire, ventes, réceptions, régularisation).
 * Une seule source de vérité : création directe MouvementStock ; stock = SUM(mouvements) en lecture.
 */
@Injectable()
export class MouvementStockService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Crée un mouvement de stock (entrée, sortie, inventaire, ajustement).
   * Le stock courant est toujours calculé côté lecture via SUM(mouvements).
   */
  async create(articleId: string, dto: CreateMouvementStockDto): Promise<MouvementStock> {
    const article = await this.prisma.article.findUnique({ where: { id: articleId } });
    if (!article) throw new NotFoundException(`Article "${articleId}" introuvable`);
    return this.prisma.mouvementStock.create({
      data: {
        articleId,
        quantite: dto.quantite,
        type: dto.type,
        motif: dto.motif ?? null,
      },
      include: { article: { select: { id: true, reference: true, libelle: true } } },
    });
  }

  /** Tous les mouvements d'un article (historique). */
  async findAllByArticle(articleId: string): Promise<MouvementStock[]> {
    return this.prisma.mouvementStock.findMany({
      where: { articleId },
      orderBy: { createdAt: 'desc' },
      include: { article: { select: { id: true, reference: true, libelle: true } } },
    });
  }

  /**
   * Liste paginée/filtrée des mouvements (inventaire global).
   * Filtres optionnels : articleId, dateFrom, dateTo.
   */
  async findAll(filters?: {
    articleId?: string;
    dateFrom?: Date;
    dateTo?: Date;
    limit?: number;
  }): Promise<MouvementStock[]> {
    const where: { articleId?: string; createdAt?: { gte?: Date; lte?: Date } } = {};
    if (filters?.articleId) where.articleId = filters.articleId;
    if (filters?.dateFrom || filters?.dateTo) {
      where.createdAt = {};
      if (filters.dateFrom) where.createdAt.gte = filters.dateFrom;
      if (filters.dateTo) where.createdAt.lte = filters.dateTo;
    }
    return this.prisma.mouvementStock.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: Math.min(filters?.limit ?? 200, 500),
      include: { article: { select: { id: true, reference: true, libelle: true } } },
    });
  }
}
