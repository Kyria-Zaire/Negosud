import { Module } from '@nestjs/common';
import { CommandeClientController } from './commande-client.controller';
import { CommandeClientService } from './commande-client.service';

@Module({
  controllers: [CommandeClientController],
  providers: [CommandeClientService],
  exports: [CommandeClientService],
})
export class CommandeClientModule {}
