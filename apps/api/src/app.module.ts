import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module';
import { FamilleModule } from './famille/famille.module';
import { MaisonModule } from './maison/maison.module';
import { ArticleModule } from './article/article.module';
import { MouvementStockModule } from './mouvement-stock/mouvement-stock.module';
import { CommandeFournisseurModule } from './commande-fournisseur/commande-fournisseur.module';
import { ClientModule } from './client/client.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { CommandeClientModule } from './commande-client/commande-client.module';
import { ContactModule } from './contact/contact.module';
import { CheckoutModule } from './checkout/checkout.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    HealthModule,
    FamilleModule,
    MaisonModule,
    ArticleModule,
    MouvementStockModule,
    CommandeFournisseurModule,
    ClientModule,
    DashboardModule,
    CommandeClientModule,
    ContactModule,
    CheckoutModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: JwtAuthGuard }],
})
export class AppModule {}
