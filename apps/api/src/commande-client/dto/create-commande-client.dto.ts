import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export class ClientInfoDto {
  @ApiProperty({ example: 'client@example.com' })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({ example: 'Jean Dupont' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  nom?: string;

  @ApiPropertyOptional({ example: '12 rue de la Paix, Reims' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  adresse?: string;
}

export class LigneCommandeClientDto {
  @ApiProperty({ description: 'ID article' })
  @IsString()
  articleId!: string;

  @ApiProperty({ example: 2, minimum: 1 })
  @IsNumber()
  @Min(1)
  quantite!: number;
}

export class CreateCommandeClientDto {
  @ApiProperty({ type: ClientInfoDto })
  @ValidateNested()
  @Type(() => ClientInfoDto)
  client!: ClientInfoDto;

  @ApiProperty({ type: [LigneCommandeClientDto], description: 'Lignes de la commande' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LigneCommandeClientDto)
  lignes!: LigneCommandeClientDto[];
}
