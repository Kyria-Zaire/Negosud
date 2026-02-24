import { Module } from '@nestjs/common';
import { MouvementStockController } from './mouvement-stock.controller';
import { MouvementStockService } from './mouvement-stock.service';

@Module({
  controllers: [MouvementStockController],
  providers: [MouvementStockService],
  exports: [MouvementStockService],
})
export class MouvementStockModule {}
