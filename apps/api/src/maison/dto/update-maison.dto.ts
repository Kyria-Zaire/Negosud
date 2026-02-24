import { PartialType } from '@nestjs/swagger';
import { CreateMaisonDto } from './create-maison.dto';

/**
 * DTO mise à jour partielle (PATCH).
 * Tous les champs de CreateMaisonDto sont optionnels.
 */
export class UpdateMaisonDto extends PartialType(CreateMaisonDto) {}
