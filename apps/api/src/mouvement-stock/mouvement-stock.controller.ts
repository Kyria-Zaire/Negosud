import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { MouvementStockService } from './mouvement-stock.service';

/**
 * Controller REST Mouvements de stock (inventaire).
 * POST /articles/:id/mouvement est sur ArticleController pour cohérence REST.
 */
@ApiTags('mouvements-stock')
@Controller('mouvements-stock')
export class MouvementStockController {
  constructor(private readonly mouvementStockService: MouvementStockService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les mouvements (filtres optionnels)' })
  @ApiQuery({ name: 'articleId', required: false })
  @ApiQuery({ name: 'dateFrom', required: false, description: 'ISO date' })
  @ApiQuery({ name: 'dateTo', required: false, description: 'ISO date' })
  @ApiQuery({ name: 'limit', required: false, description: 'Max 500' })
  @ApiResponse({ status: 200, description: 'Liste des mouvements' })
  findAll(
    @Query('articleId') articleId?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
    @Query('limit') limit?: string,
  ) {
    const filters: { articleId?: string; dateFrom?: Date; dateTo?: Date; limit?: number } = {};
    if (articleId) filters.articleId = articleId;
    if (dateFrom) filters.dateFrom = new Date(dateFrom);
    if (dateTo) filters.dateTo = new Date(dateTo);
    if (limit) filters.limit = Math.min(parseInt(limit, 10) || 200, 500);
    return this.mouvementStockService.findAll(filters);
  }

  @Get('article/:articleId')
  @ApiOperation({ summary: 'Historique des mouvements d\'un article' })
  @ApiParam({ name: 'articleId' })
  @ApiResponse({ status: 200, description: 'Liste des mouvements' })
  findAllByArticle(@Param('articleId') articleId: string) {
    return this.mouvementStockService.findAllByArticle(articleId);
  }
}
