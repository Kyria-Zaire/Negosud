import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUrl } from 'class-validator';

/**
 * Création d'une session Stripe Checkout (tunnel paiement).
 * Après création de la commande client, le front redirige vers l'URL retournée.
 */
export class CreateCheckoutSessionDto {
  @ApiProperty({ description: 'ID de la commande client déjà créée' })
  @IsString()
  commandeId!: string;

  @ApiProperty({ example: 'https://mon-site.com/paiement/success' })
  @IsUrl()
  successUrl!: string;

  @ApiProperty({ example: 'https://mon-site.com/paiement/cancel' })
  @IsUrl()
  cancelUrl!: string;
}
