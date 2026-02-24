import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StatutCommandeClient } from '@stive/database';
import { CreateCommandeClientDto } from './dto/create-commande-client.dto';

function toNum(v: unknown): number {
  if (v == null) return 0;
  if (typeof v === 'number' && !Number.isNaN(v)) return v;
  if (typeof v === 'object' && v !== null && 'toNumber' in v && typeof (v as { toNumber: () => number }).toNumber === 'function')
    return (v as { toNumber: () => number }).toNumber();
  return Number(v);
}

@Injectable()
export class CommandeClientService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Crée une commande client (e-commerce). Crée ou réutilise le client par email.
   * Accepte la commande même si stock insuffisant (gestion métier à renforcer plus tard).
   */
  async create(dto: CreateCommandeClientDto) {
    const client = await this.prisma.client.upsert({
      where: { email: dto.client.email },
      create: {
        email: dto.client.email,
        nom: dto.client.nom,
        adresse: dto.client.adresse,
      },
      update: {
        ...(dto.client.nom && { nom: dto.client.nom }),
        ...(dto.client.adresse && { adresse: dto.client.adresse }),
      },
    });

    const articleIds = [...new Set(dto.lignes.map((l) => l.articleId))];
    const articles = await this.prisma.article.findMany({
      where: { id: { in: articleIds } },
      select: { id: true, prixUnitaire: true },
    });
    const prixMap = new Map(articles.map((a) => [a.id, toNum(a.prixUnitaire)]));

    let totalNum = 0;
    const lignesData = dto.lignes.map((l) => {
      const prixUnitaire = prixMap.get(l.articleId) ?? 0;
      totalNum += prixUnitaire * l.quantite;
      return {
        articleId: l.articleId,
        quantite: l.quantite,
        prixUnitaire,
      };
    });

    const commande = await this.prisma.commandeClient.create({
      data: {
        clientId: client.id,
        statut: StatutCommandeClient.VALIDEE,
        total: totalNum,
        lignes: {
          create: lignesData,
        },
      },
      include: {
        client: { select: { id: true, email: true, nom: true, adresse: true } },
        lignes: {
          include: {
            article: { select: { id: true, reference: true, libelle: true, prixUnitaire: true } },
          },
        },
      },
    });

    return {
      ...commande,
      total: Number(commande.total),
      lignes: commande.lignes.map((l) => ({
        ...l,
        prixUnitaire: Number(l.prixUnitaire),
        article: l.article
          ? { ...l.article, prixUnitaire: Number(l.article.prixUnitaire) }
          : null,
      })),
    };
  }

  async findOne(id: string) {
    const commande = await this.prisma.commandeClient.findUnique({
      where: { id },
      include: {
        client: true,
        lignes: { include: { article: true } },
      },
    });
    if (!commande) throw new NotFoundException(`Commande "${id}" introuvable`);
    return {
      ...commande,
      total: Number(commande.total),
      lignes: commande.lignes.map((l) => ({
        ...l,
        prixUnitaire: Number(l.prixUnitaire),
        article: l.article
          ? { ...l.article, prixUnitaire: Number(l.article.prixUnitaire), prixCarton: l.article.prixCarton ? Number(l.article.prixCarton) : null }
          : null,
      })),
    };
  }
}
