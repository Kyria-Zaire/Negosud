import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('kpis')
  @ApiOperation({ summary: 'KPIs back-office : alerte stock, commandes en attente, valeur stock' })
  @ApiResponse({ status: 200, description: 'articlesEnAlerte, commandesEnAttente, stockTotalValeur' })
  getKpis() {
    return this.dashboardService.getKpis();
  }
}
