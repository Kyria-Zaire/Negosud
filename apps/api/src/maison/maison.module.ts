import { Module } from '@nestjs/common';
import { MaisonController } from './maison.controller';
import { MaisonService } from './maison.service';

@Module({
  controllers: [MaisonController],
  providers: [MaisonService],
  exports: [MaisonService],
})
export class MaisonModule {}
