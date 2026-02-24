import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Client, Prisma } from '@stive/database';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateClientDto): Promise<Client> {
    return this.prisma.client.create({
      data: dto as Prisma.ClientCreateInput,
    });
  }

  async findAll(): Promise<Client[]> {
    return this.prisma.client.findMany({
      orderBy: { email: 'asc' },
    });
  }

  async findOne(id: string): Promise<Client> {
    const client = await this.prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundException(`Client "${id}" introuvable`);
    return client;
  }

  async update(id: string, dto: UpdateClientDto): Promise<Client> {
    await this.findOne(id);
    return this.prisma.client.update({
      where: { id },
      data: dto as Prisma.ClientUpdateInput,
    });
  }

  async remove(id: string): Promise<{ id: string }> {
    await this.findOne(id);
    await this.prisma.client.delete({ where: { id } });
    return { id };
  }
}
