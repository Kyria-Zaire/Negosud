import { Module } from '@nestjs/common';
import { CommandeFournisseurController } from './commande-fournisseur.controller';
import { CommandeFournisseurService } from './commande-fournisseur.service';
import { ArticleModule } from '../article/article.module';

@Module({
  imports: [ArticleModule],
  controllers: [CommandeFournisseurController],
  providers: [CommandeFournisseurService],
  exports: [CommandeFournisseurService],
})
export class CommandeFournisseurModule {}
