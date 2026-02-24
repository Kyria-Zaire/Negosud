import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

/**
 * DTO création d'une Maison (référentiel catalogue).
 * Validation via class-validator (ValidationPipe global).
 */
export class CreateMaisonDto {
  @ApiProperty({ example: 'Tariquet', description: 'Nom de la maison' })
  @IsString()
  @MaxLength(120)
  nom!: string;
}
