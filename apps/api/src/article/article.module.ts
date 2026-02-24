import { Module } from '@nestjs/common';
import { ArticleController } from './article.controller';
import { ArticleService } from './article.service';
import { MouvementStockModule } from '../mouvement-stock/mouvement-stock.module';

@Module({
  imports: [MouvementStockModule],
  controllers: [ArticleController],
  providers: [ArticleService],
  exports: [ArticleService],
})
export class ArticleModule {}
