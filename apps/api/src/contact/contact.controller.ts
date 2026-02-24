import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ContactDto } from './dto/contact.dto';

@ApiTags('contact')
@Controller('contact')
export class ContactController {
  @Post()
  @ApiOperation({ summary: 'Envoyer un message contact (log pour l\'instant)' })
  @ApiResponse({ status: 200, description: 'Message enregistré' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  send(@Body() dto: ContactDto) {
    // Placeholder: log en console. À remplacer par email (SendGrid, Resend, etc.) ou file.
    console.log('[Contact]', new Date().toISOString(), {
      nom: dto.nom,
      email: dto.email,
      message: dto.message,
    });
    return { ok: true, message: 'Message reçu. Nous vous recontacterons sous 48h.' };
  }
}
