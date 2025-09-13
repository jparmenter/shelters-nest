import { Controller, Get } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Controller('cats')
export class CatsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async findAll() {
    return this.prisma.cat.findMany();
  }
}
