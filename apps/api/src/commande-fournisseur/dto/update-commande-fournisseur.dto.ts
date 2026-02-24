import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsEnum, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { StatutCommandeFournisseur } from '@stive/database';
import { CreateLigneCommandeFournisseurDto } from './create-ligne-commande-fournisseur.dto';

export class UpdateCommandeFournisseurDto {
  @ApiPropertyOptional({ enum: StatutCommandeFournisseur })
  @IsOptional()
  @IsEnum(StatutCommandeFournisseur)
  statut?: StatutCommandeFournisseur;

  @ApiPropertyOptional({ type: [CreateLigneCommandeFournisseurDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateLigneCommandeFournisseurDto)
  lignes?: CreateLigneCommandeFournisseurDto[];
}
