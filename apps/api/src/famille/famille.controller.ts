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
import { FamilleService } from './famille.service';
import { CreateFamilleDto } from './dto/create-famille.dto';
import { UpdateFamilleDto } from './dto/update-famille.dto';

/**
 * Controller REST Familles.
 * Préfixe : /api/familles (globalPrefix 'api' dans main.ts).
 * Swagger : tag "familles" pour regrouper la doc.
 */
@ApiTags('familles')
@Controller('familles')
export class FamilleController {
  constructor(private readonly familleService: FamilleService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une famille' })
  @ApiResponse({ status: 201, description: 'Famille créée' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: CreateFamilleDto) {
    return this.familleService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les familles' })
  @ApiResponse({ status: 200, description: 'Liste des familles' })
  findAll() {
    return this.familleService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une famille par id' })
  @ApiParam({ name: 'id', description: 'CUID de la famille' })
  @ApiResponse({ status: 200, description: 'Famille trouvée' })
  @ApiResponse({ status: 404, description: 'Famille introuvable' })
  findOne(@Param('id') id: string) {
    return this.familleService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une famille' })
  @ApiParam({ name: 'id', description: 'CUID de la famille' })
  @ApiResponse({ status: 200, description: 'Famille mise à jour' })
  @ApiResponse({ status: 404, description: 'Famille introuvable' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateFamilleDto,
  ) {
    return this.familleService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une famille' })
  @ApiParam({ name: 'id', description: 'CUID de la famille' })
  @ApiResponse({ status: 204, description: 'Famille supprimée' })
  @ApiResponse({ status: 404, description: 'Famille introuvable' })
  async remove(@Param('id') id: string) {
    await this.familleService.remove(id);
  }
}
