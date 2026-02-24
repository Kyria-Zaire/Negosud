import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateLigneCommandeFournisseurDto {
  @ApiProperty({ description: 'ID de l\'article' })
  @IsString()
  articleId!: string;

  @ApiProperty({ example: 24, description: 'Quantité commandée' })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  quantite!: number;

  @ApiPropertyOptional({ example: 6.9, description: 'Prix unitaire (optionnel)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  prixUnitaire?: number;
}
