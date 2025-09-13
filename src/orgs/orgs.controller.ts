import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Prisma } from 'generated/prisma/wasm';
import { PrismaService } from 'src/prisma.service';

@Controller('orgs')
export class OrgsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async findAll() {
    return this.prisma.org.findMany();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.prisma.org.findUnique({ where: { id: Number(id) } });
  }

  @Get(':id/cats')
  async findCats(@Param('id') id: string) {
    return this.prisma.cat.findMany({ where: { orgId: Number(id) } });
  }

  @Post()
  async create(@Body() data: Prisma.orgCreateInput) {
    return this.prisma.org.create({
      data,
    });
  }
}
