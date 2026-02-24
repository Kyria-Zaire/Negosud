import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsInt,
  IsNumber,
  Min,
  MaxLength,
  IsUrl,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * DTO création d'un Article (catalogue + stock).
 * Référence unique, relation Fournisseur obligatoire.
 */
export class CreateArticleDto {
  @ApiProperty({ example: 'TAR-BLANC-2023', description: 'Référence unique' })
  @IsString()
  @MaxLength(80)
  reference!: string;

  @ApiProperty({ example: 'Côtes de Gascogne Blanc', description: 'Libellé' })
  @IsString()
  @MaxLength(200)
  libelle!: string;

  @ApiPropertyOptional({ example: 2023, description: 'Millésime' })
  @IsOptional()
  @IsInt()
  @Min(1900)
  @Type(() => Number)
  annee?: number;

  @ApiProperty({ example: 6.9, description: 'Prix unitaire' })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  prixUnitaire!: number;

  @ApiPropertyOptional({ example: 41.4, description: 'Prix carton' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  prixCarton?: number;

  @ApiProperty({ example: 10, description: 'Seuil minimum (réappro auto)' })
  @IsInt()
  @Min(0)
  @Type(() => Number)
  seuilMinimum!: number;

  @ApiPropertyOptional({ example: 'https://example.com/photo.jpg' })
  @IsOptional()
  @IsString()
  @IsUrl()
  @MaxLength(500)
  photoUrl?: string;

  @ApiProperty({ description: 'ID Famille (référentiel)' })
  @IsString()
  familleId!: string;

  @ApiProperty({ description: 'ID Maison (référentiel)' })
  @IsString()
  maisonId!: string;

  @ApiProperty({ description: 'ID Fournisseur (obligatoire pour réappro)' })
  @IsString()
  fournisseurId!: string;
}
