import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller';
import { InitController } from './init/init.controller';
import { PrismaService } from './prisma.service';

@Module({
  imports: [],
  controllers: [CatsController, InitController],
  providers: [PrismaService],
})
export class AppModule {}
