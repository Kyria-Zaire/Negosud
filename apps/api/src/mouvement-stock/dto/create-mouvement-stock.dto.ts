import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsEnum, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { TypeMouvementStock } from '@stive/database';

/**
 * DTO création d'un mouvement de stock (inventaire, vente, réception, régularisation).
 * ENTREE = réception livraison, SORTIE = vente/sortie, INVENTAIRE/AJUSTEMENT = régularisation.
 */
export class CreateMouvementStockDto {
  @ApiProperty({ example: 10, description: 'Quantité (positive)' })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  quantite!: number;

  @ApiProperty({
    enum: ['ENTREE', 'SORTIE', 'INVENTAIRE', 'AJUSTEMENT'],
    description: 'ENTREE= réception, SORTIE= vente, INVENTAIRE/AJUSTEMENT= régularisation',
  })
  @IsEnum(TypeMouvementStock)
  type!: TypeMouvementStock;

  @ApiPropertyOptional({ example: 'Régularisation inventaire 01/2025' })
  @IsOptional()
  @IsString()
  motif?: string;
}
