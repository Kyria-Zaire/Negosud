import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ArticleService } from '../article/article.service';
import {
  CommandeFournisseur,
  Prisma,
  StatutCommandeFournisseur,
  TypeMouvementStock,
} from '@stive/database';
import { CreateCommandeFournisseurDto } from './dto/create-commande-fournisseur.dto';
import { UpdateCommandeFournisseurDto } from './dto/update-commande-fournisseur.dto';

/**
 * Service commandes fournisseurs : CRUD, marquer livrée (RECUE → mouvements ENTREE), réappro auto.
 */
@Injectable()
export class CommandeFournisseurService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly articleService: ArticleService,
  ) {}

  async create(dto: CreateCommandeFournisseurDto): Promise<CommandeFournisseur> {
    if (!dto.lignes?.length) {
      throw new BadRequestException('Au moins une ligne est requise');
    }
    return this.prisma.commandeFournisseur.create({
      data: {
        fournisseurId: dto.fournisseurId,
        statut: dto.statut ?? StatutCommandeFournisseur.BROUILLON,
        lignes: {
          create: dto.lignes.map((l) => ({
            articleId: l.articleId,
            quantite: l.quantite,
            prixUnitaire: l.prixUnitaire ?? undefined,
          })),
        },
      },
      include: { fournisseur: true, lignes: { include: { article: true } } },
    });
  }

  async findAll(): Promise<CommandeFournisseur[]> {
    return this.prisma.commandeFournisseur.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        fournisseur: { select: { id: true, nom: true } },
        lignes: { include: { article: { select: { id: true, reference: true, libelle: true } } } },
      },
    });
  }

  async findOne(id: string) {
    const cmd = await this.prisma.commandeFournisseur.findUnique({
      where: { id },
      include: {
        fournisseur: true,
        lignes: { include: { article: true } },
      },
    });
    if (!cmd) throw new NotFoundException(`Commande fournisseur "${id}" introuvable`);
    return cmd;
  }

  async update(id: string, dto: UpdateCommandeFournisseurDto) {
    await this.findOne(id);
    const data: Prisma.CommandeFournisseurUpdateInput = {};
    if (dto.statut != null) data.statut = dto.statut;
    if (dto.lignes != null) {
      await this.prisma.ligneCommandeFournisseur.deleteMany({ where: { commandeId: id } });
      data.lignes = {
        create: dto.lignes.map((l) => ({
          articleId: l.articleId,
          quantite: l.quantite,
          prixUnitaire: l.prixUnitaire ?? undefined,
        })),
      };
    }
    return this.prisma.commandeFournisseur.update({
      where: { id },
      data,
      include: { fournisseur: true, lignes: { include: { article: true } } },
    });
  }

  async remove(id: string): Promise<{ id: string }> {
    await this.findOne(id);
    await this.prisma.commandeFournisseur.delete({ where: { id } });
    return { id };
  }

  /**
   * Déclenche la réappro auto pour un article (appel checkAndCreateReapproAuto).
   */
  async triggerReapproAuto(articleId: string) {
    return this.articleService.checkAndCreateReapproAuto(articleId);
  }

  /**
   * Marque la commande comme livrée (RECUE) et crée les MouvementStock ENTREE pour chaque ligne.
   */
  async marquerLivree(id: string) {
    const cmd = await this.prisma.commandeFournisseur.findUnique({
      where: { id },
      include: { lignes: true },
    });
    if (!cmd) throw new NotFoundException(`Commande "${id}" introuvable`);
    if (cmd.statut === StatutCommandeFournisseur.RECUE) {
      throw new BadRequestException('Commande déjà livrée');
    }
    await this.prisma.$transaction(async (tx) => {
      await tx.commandeFournisseur.update({
        where: { id },
        data: { statut: StatutCommandeFournisseur.RECUE },
      });
      for (const ligne of cmd.lignes) {
        await tx.mouvementStock.create({
          data: {
            articleId: ligne.articleId,
            quantite: ligne.quantite,
            type: TypeMouvementStock.ENTREE,
            motif: `Livraison commande fournisseur ${id}`,
          },
        });
      }
    });
    return this.findOne(id);
  }
}
