import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { PrismaService } from 'src/prisma.service';

@Controller('cats')
export class CatsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async findAll() {
    return this.prisma.cat.findMany();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.prisma.cat.findUnique({ where: { id: Number(id) } });
  }

  @Post()
  async create(@Body() data: Prisma.catCreateInput) {
    return this.prisma.cat.create({
      data,
    });
  }
}
