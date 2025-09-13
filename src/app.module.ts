import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller';
import { InitController } from './init/init.controller';
import { PrismaService } from './prisma.service';
import { OrgsController } from './orgs/orgs.controller';

@Module({
  imports: [],
  controllers: [CatsController, InitController, OrgsController],
  providers: [PrismaService],
})
export class AppModule {}
