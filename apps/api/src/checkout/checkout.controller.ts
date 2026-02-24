import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CheckoutService } from './checkout.service';
import { CreateCheckoutSessionDto } from './dto/create-checkout-session.dto';

/**
 * Tunnel paiement Stripe Checkout (bonus soutenance).
 * POST /api/checkout/session après création de la commande client.
 */
@ApiTags('checkout')
@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post('session')
  @ApiOperation({ summary: 'Créer une session Stripe Checkout' })
  @ApiResponse({ status: 201, description: 'URL de redirection Stripe' })
  @ApiResponse({ status: 404, description: 'Commande introuvable' })
  createSession(@Body() dto: CreateCheckoutSessionDto) {
    return this.checkoutService.createSession(dto);
  }
}
