import { PartialType } from '@nestjs/swagger';
import { CreateFamilleDto } from './create-famille.dto';

/**
 * DTO mise à jour partielle (PATCH).
 * Tous les champs de CreateFamilleDto sont optionnels.
 */
export class UpdateFamilleDto extends PartialType(CreateFamilleDto) {}
