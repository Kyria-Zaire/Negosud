import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCheckoutSessionDto } from './dto/create-checkout-session.dto';

@Injectable()
export class CheckoutService {
  private readonly stripe: Stripe | null;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {
    const secret = this.config.get<string>('STRIPE_SECRET_KEY');
    this.stripe = secret?.startsWith('sk_') ? new Stripe(secret) : null;
  }

  /**
   * Crée une session Stripe Checkout pour une commande existante.
   * Retourne l'URL de redirection. Si Stripe n'est pas configuré, throw.
   */
  async createSession(dto: CreateCheckoutSessionDto): Promise<{ url: string }> {
    if (!this.stripe) {
      throw new Error('Stripe non configuré (STRIPE_SECRET_KEY manquant ou invalide)');
    }

    const commande = await this.prisma.commandeClient.findUnique({
      where: { id: dto.commandeId },
      include: {
        lignes: { include: { article: true } },
      },
    });

    if (!commande) {
      throw new NotFoundException(`Commande "${dto.commandeId}" introuvable`);
    }

    const lineItems: { price_data: { currency: string; product_data: { name: string }; unit_amount: number }; quantity: number }[] = commande.lignes.map((l) => {
      const unitAmount = Math.round(Number(l.prixUnitaire) * 100); // centimes
      return {
        price_data: {
          currency: 'eur',
          product_data: {
            name: l.article?.libelle ?? `Article ${l.articleId}`,
          },
          unit_amount: unitAmount,
        },
        quantity: l.quantite,
      };
    });

    if (lineItems.length === 0) {
      throw new Error('Commande sans lignes');
    }

    const session = await this.stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      success_url: dto.successUrl,
      cancel_url: dto.cancelUrl,
      metadata: { commandeId: dto.commandeId },
      payment_intent_data: { metadata: { commandeId: dto.commandeId } },
    });

    if (!session.url) {
      throw new Error('Stripe n\'a pas retourné d\'URL de checkout');
    }

    return { url: session.url };
  }
}
