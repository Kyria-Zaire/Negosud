import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Famille, Prisma } from '@stive/database';
import { CreateFamilleDto } from './dto/create-famille.dto';
import { UpdateFamilleDto } from './dto/update-famille.dto';

/**
 * Service métier Famille (CRUD).
 * Délègue à Prisma, expose des erreurs métier (NotFoundException).
 */
@Injectable()
export class FamilleService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFamilleDto): Promise<Famille> {
    return this.prisma.famille.create({
      data: dto as Prisma.FamilleCreateInput,
    });
  }

  async findAll(): Promise<Famille[]> {
    return this.prisma.famille.findMany({
      orderBy: { nom: 'asc' },
    });
  }

  async findOne(id: string): Promise<Famille> {
    const famille = await this.prisma.famille.findUnique({
      where: { id },
    });
    if (!famille) {
      throw new NotFoundException(`Famille avec id "${id}" introuvable`);
    }
    return famille;
  }

  async update(id: string, dto: UpdateFamilleDto): Promise<Famille> {
    await this.findOne(id);
    return this.prisma.famille.update({
      where: { id },
      data: dto as Prisma.FamilleUpdateInput,
    });
  }

  async remove(id: string): Promise<{ id: string }> {
    await this.findOne(id);
    await this.prisma.famille.delete({ where: { id } });
    return { id };
  }
}
