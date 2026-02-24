import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Maison, Prisma } from '@stive/database';
import { CreateMaisonDto } from './dto/create-maison.dto';
import { UpdateMaisonDto } from './dto/update-maison.dto';

/**
 * Service métier Maison (CRUD).
 * Délègue à Prisma, expose des erreurs métier (NotFoundException).
 */
@Injectable()
export class MaisonService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMaisonDto): Promise<Maison> {
    return this.prisma.maison.create({
      data: dto as Prisma.MaisonCreateInput,
    });
  }

  async findAll(): Promise<Maison[]> {
    return this.prisma.maison.findMany({
      orderBy: { nom: 'asc' },
    });
  }

  async findOne(id: string): Promise<Maison> {
    const maison = await this.prisma.maison.findUnique({
      where: { id },
    });
    if (!maison) {
      throw new NotFoundException(`Maison avec id "${id}" introuvable`);
    }
    return maison;
  }

  async update(id: string, dto: UpdateMaisonDto): Promise<Maison> {
    await this.findOne(id);
    return this.prisma.maison.update({
      where: { id },
      data: dto as Prisma.MaisonUpdateInput,
    });
  }

  async remove(id: string): Promise<{ id: string }> {
    await this.findOne(id);
    await this.prisma.maison.delete({ where: { id } });
    return { id };
  }
}
