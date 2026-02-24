import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { StatutCommandeFournisseur } from '@stive/database';
import { CreateLigneCommandeFournisseurDto } from './create-ligne-commande-fournisseur.dto';

export class CreateCommandeFournisseurDto {
  @ApiProperty({ description: 'ID du fournisseur' })
  @IsString()
  fournisseurId!: string;

  @ApiPropertyOptional({ enum: StatutCommandeFournisseur })
  @IsOptional()
  @IsEnum(StatutCommandeFournisseur)
  statut?: StatutCommandeFournisseur;

  @ApiProperty({ type: [CreateLigneCommandeFournisseurDto], description: 'Lignes de la commande' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateLigneCommandeFournisseurDto)
  lignes!: CreateLigneCommandeFournisseurDto[];
}
