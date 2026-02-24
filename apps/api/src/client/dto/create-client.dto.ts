import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

/**
 * DTO création Client (e-commerce, commandes). CRUD basique — à approfondir plus tard.
 */
export class CreateClientDto {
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
