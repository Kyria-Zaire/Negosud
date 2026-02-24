import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { FamilleType } from '@stive/database';

/**
 * DTO création d'une Famille (référentiel catalogue).
 * Validation via class-validator (ValidationPipe global).
 */
export class CreateFamilleDto {
  @ApiProperty({ example: 'Vins blancs', description: 'Nom de la famille' })
  @IsString()
  @MaxLength(120)
  nom!: string;

  @ApiPropertyOptional({ enum: FamilleType, description: 'Type de vin' })
  @IsOptional()
  @IsEnum(FamilleType)
  type?: FamilleType;
}
