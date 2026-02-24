import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class ContactDto {
  @ApiProperty({ example: 'Jean Dupont' })
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  nom!: string;

  @ApiProperty({ example: 'jean@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Bonjour, je souhaite des informations sur...' })
  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  message!: string;
}
