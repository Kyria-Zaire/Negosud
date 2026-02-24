import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CommandeClientService } from './commande-client.service';
import { CreateCommandeClientDto } from './dto/create-commande-client.dto';

@ApiTags('commandes-clients')
@Controller('commandes-clients')
export class CommandeClientController {
  constructor(private readonly commandeClientService: CommandeClientService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une commande client (e-commerce)' })
  @ApiResponse({ status: 201, description: 'Commande créée' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: CreateCommandeClientDto) {
    return this.commandeClientService.create(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une commande client' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Commande trouvée' })
  @ApiResponse({ status: 404, description: 'Commande introuvable' })
  findOne(@Param('id') id: string) {
    return this.commandeClientService.findOne(id);
  }
}
