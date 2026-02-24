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
import { MaisonService } from './maison.service';
import { CreateMaisonDto } from './dto/create-maison.dto';
import { UpdateMaisonDto } from './dto/update-maison.dto';

/**
 * Controller REST Maisons.
 * Préfixe : /api/maisons (globalPrefix 'api' dans main.ts).
 * Swagger : tag "maisons" pour regrouper la doc.
 */
@ApiTags('maisons')
@Controller('maisons')
export class MaisonController {
  constructor(private readonly maisonService: MaisonService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une maison' })
  @ApiResponse({ status: 201, description: 'Maison créée' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: CreateMaisonDto) {
    return this.maisonService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les maisons' })
  @ApiResponse({ status: 200, description: 'Liste des maisons' })
  findAll() {
    return this.maisonService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une maison par id' })
  @ApiParam({ name: 'id', description: 'CUID de la maison' })
  @ApiResponse({ status: 200, description: 'Maison trouvée' })
  @ApiResponse({ status: 404, description: 'Maison introuvable' })
  findOne(@Param('id') id: string) {
    return this.maisonService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une maison' })
  @ApiParam({ name: 'id', description: 'CUID de la maison' })
  @ApiResponse({ status: 200, description: 'Maison mise à jour' })
  @ApiResponse({ status: 404, description: 'Maison introuvable' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMaisonDto,
  ) {
    return this.maisonService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une maison' })
  @ApiParam({ name: 'id', description: 'CUID de la maison' })
  @ApiResponse({ status: 204, description: 'Maison supprimée' })
  @ApiResponse({ status: 404, description: 'Maison introuvable' })
  async remove(@Param('id') id: string) {
    await this.maisonService.remove(id);
  }
}
