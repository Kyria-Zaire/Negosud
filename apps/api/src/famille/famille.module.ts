import { Module } from '@nestjs/common';
import { FamilleController } from './famille.controller';
import { FamilleService } from './famille.service';

@Module({
  controllers: [FamilleController],
  providers: [FamilleService],
  exports: [FamilleService],
})
export class FamilleModule {}
