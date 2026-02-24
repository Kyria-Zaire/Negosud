import { PartialType } from '@nestjs/swagger';
import { CreateArticleDto } from './create-article.dto';

/**
 * DTO mise à jour partielle (PATCH).
 * Tous les champs de CreateArticleDto sont optionnels.
 */
export class UpdateArticleDto extends PartialType(CreateArticleDto) {}
