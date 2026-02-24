import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TypeMouvementStock } from '@stive/database';

/** KPIs pour le dashboard back-office (évite de charger tout le catalogue). */
export interface DashboardKpis {
  articlesEnAlerte: number;
  commandesEnAttente: number;
  stockTotalValeur: number;
}

/**
 * Service dashboard : agrégations légères pour KPI (scalable 10k articles).
 * Deux requêtes : articles + mouvements ; pas de N+1.
 */
@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getKpis(): Promise<DashboardKpis> {
    const [articles, mouvements, commandesEnAttente] = await Promise.all([
      this.prisma.article.findMany({
        select: { id: true, prixUnitaire: true, seuilMinimum: true },
      }),
      this.prisma.mouvementStock.findMany({
        select: { articleId: true, quantite: true, type: true },
      }),
      this.prisma.commandeFournisseur.count({
        where: {
          statut: { in: ['EN_ATTENTE', 'ENVOYEE'] },
        },
      }),
    ]);

    const stockByArticle = new Map<string, number>();
    for (const a of articles) stockByArticle.set(a.id, 0);
    for (const m of mouvements) {
      const cur = stockByArticle.get(m.articleId) ?? 0;
      const delta =
        m.type === TypeMouvementStock.SORTIE ? -m.quantite : m.quantite;
      stockByArticle.set(m.articleId, cur + delta);
    }

    let articlesEnAlerte = 0;
    let stockTotalValeur = 0;
    for (const a of articles) {
      const stock = stockByArticle.get(a.id) ?? 0;
      if (stock < a.seuilMinimum) articlesEnAlerte++;
      stockTotalValeur += Number(a.prixUnitaire) * stock;
    }

    return {
      articlesEnAlerte,
      commandesEnAttente,
      stockTotalValeur: Math.round(stockTotalValeur * 100) / 100,
    };
  }
}
