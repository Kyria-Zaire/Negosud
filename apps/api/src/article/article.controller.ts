import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ArticleService } from './article.service';
import { MouvementStockService } from '../mouvement-stock/mouvement-stock.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { CreateMouvementStockDto } from '../mouvement-stock/dto/create-mouvement-stock.dto';

/**
 * Controller REST Articles (catalogue + stock).
 * Préfixe : /api/articles.
 */
@ApiTags('articles')
@Controller('articles')
export class ArticleController {
  constructor(
    private readonly articleService: ArticleService,
    private readonly mouvementStockService: MouvementStockService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Créer un article' })
  @ApiResponse({ status: 201, description: 'Article créé' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: CreateArticleDto): Promise<Record<string, unknown>> {
    return this.articleService.create(dto) as unknown as Promise<Record<string, unknown>>;
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les articles (avec stock calculé)' })
  @ApiResponse({ status: 200, description: 'Liste des articles' })
  findAll(): Promise<Record<string, unknown>[]> {
    return this.articleService.findAll() as unknown as Promise<Record<string, unknown>[]>;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'un article par id' })
  @ApiParam({ name: 'id', description: 'CUID de l\'article' })
  @ApiResponse({ status: 200, description: 'Article trouvé' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  findOne(@Param('id') id: string): Promise<Record<string, unknown>> {
    return this.articleService.findOne(id) as unknown as Promise<Record<string, unknown>>;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un article' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Article mis à jour' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  update(@Param('id') id: string, @Body() dto: UpdateArticleDto): Promise<Record<string, unknown>> {
    return this.articleService.update(id, dto) as unknown as Promise<Record<string, unknown>>;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un article' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 204, description: 'Article supprimé' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  async remove(@Param('id') id: string) {
    await this.articleService.remove(id);
  }

  @Post(':id/mouvement')
  @ApiOperation({ summary: 'Créer un mouvement de stock (entrée, sortie, inventaire, régularisation)' })
  @ApiParam({ name: 'id', description: 'CUID de l\'article' })
  @ApiResponse({ status: 201, description: 'Mouvement créé' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  createMouvement(@Param('id') id: string, @Body() dto: CreateMouvementStockDto): Promise<Record<string, unknown>> {
    return this.mouvementStockService.create(id, dto) as unknown as Promise<Record<string, unknown>>;
  }

  @Post(':id/stock')
  @ApiOperation({ summary: 'Enregistrer un mouvement de stock (entrée/sortie) — raccourci' })
  @ApiParam({ name: 'id', description: 'CUID de l\'article' })
  @ApiResponse({ status: 201, description: 'Mouvement enregistré' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  updateStock(@Param('id') id: string, @Body() dto: UpdateStockDto): Promise<Record<string, unknown>> {
    return this.articleService.updateStock(
      id,
      dto.quantite,
      dto.type,
      dto.motif,
    ) as unknown as Promise<Record<string, unknown>>;
  }

  @Post(':id/reappro-auto')
  @ApiOperation({ summary: 'Vérifier seuil et créer commande fournisseur si besoin (skeleton)' })
  @ApiParam({ name: 'id', description: 'CUID de l\'article' })
  @ApiResponse({ status: 201, description: 'Commande créée ou pas de réappro' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  checkAndCreateReapproAuto(@Param('id') id: string): Promise<Record<string, unknown>> {
    return this.articleService.checkAndCreateReapproAuto(id) as unknown as Promise<Record<string, unknown>>;
  }
}
