import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsEnum, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { TypeMouvementStock } from '@stive/database';

/**
 * DTO pour enregistrer un mouvement de stock (entrée/sortie).
 */
export class UpdateStockDto {
  @ApiProperty({ example: 10, description: 'Quantité (positive)' })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  quantite!: number;

  @ApiProperty({
    enum: TypeMouvementStock,
    description: 'ENTREE/SORTIE/INVENTAIRE/AJUSTEMENT (régularisation)',
  })
  @IsEnum(TypeMouvementStock)
  type!: 'ENTREE' | 'SORTIE' | 'INVENTAIRE' | 'AJUSTEMENT';

  @ApiPropertyOptional({ example: 'Réception livraison', description: 'Motif' })
  @IsOptional()
  @IsString()
  motif?: string;
}
