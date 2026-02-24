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
import { CommandeFournisseurService } from './commande-fournisseur.service';
import { CreateCommandeFournisseurDto } from './dto/create-commande-fournisseur.dto';
import { UpdateCommandeFournisseurDto } from './dto/update-commande-fournisseur.dto';

/**
 * Controller REST Commandes fournisseurs.
 * Préfixe : /api/commandes-fournisseurs
 */
@ApiTags('commandes-fournisseurs')
@Controller('commandes-fournisseurs')
export class CommandeFournisseurController {
  constructor(private readonly commandeFournisseurService: CommandeFournisseurService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une commande fournisseur' })
  @ApiResponse({ status: 201, description: 'Commande créée' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: CreateCommandeFournisseurDto) {
    return this.commandeFournisseurService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les commandes fournisseurs' })
  @ApiResponse({ status: 200, description: 'Liste des commandes' })
  findAll() {
    return this.commandeFournisseurService.findAll();
  }

  @Post('reappro-auto/:articleId')
  @ApiOperation({ summary: 'Déclencher la réappro auto pour un article (seuil)' })
  @ApiParam({ name: 'articleId' })
  @ApiResponse({ status: 201, description: 'Commande créée ou pas de réappro' })
  @ApiResponse({ status: 404, description: 'Article introuvable' })
  triggerReapproAuto(@Param('articleId') articleId: string) {
    return this.commandeFournisseurService.triggerReapproAuto(articleId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une commande fournisseur' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Commande trouvée' })
  @ApiResponse({ status: 404, description: 'Commande introuvable' })
  findOne(@Param('id') id: string) {
    return this.commandeFournisseurService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une commande (statut, lignes)' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Commande mise à jour' })
  @ApiResponse({ status: 404, description: 'Commande introuvable' })
  update(@Param('id') id: string, @Body() dto: UpdateCommandeFournisseurDto) {
    return this.commandeFournisseurService.update(id, dto);
  }

  @Patch(':id/livree')
  @ApiOperation({ summary: 'Marquer la commande comme livrée (RECUE) et créer les entrées de stock' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Commande livrée, mouvements créés' })
  @ApiResponse({ status: 404, description: 'Commande introuvable' })
  marquerLivree(@Param('id') id: string) {
    return this.commandeFournisseurService.marquerLivree(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une commande fournisseur' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 204, description: 'Commande supprimée' })
  @ApiResponse({ status: 404, description: 'Commande introuvable' })
  async remove(@Param('id') id: string) {
    await this.commandeFournisseurService.remove(id);
  }

}
