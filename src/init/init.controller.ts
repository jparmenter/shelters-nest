import { Controller, Post } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Controller('init')
export class InitController {
  constructor(private prisma: PrismaService) {}

  @Post()
  async initialize(): Promise<string> {
    // Initialization logic here
    // Example: create a default org and a cat if none exist
    const orgCount = await this.prisma.org.count();
    if (orgCount === 0) {
      const defaultOrg = await this.prisma.org.create({
        data: {
          name: 'Phoenix Cat Cafe',
          address: '123 Main St',
          phone: '555-1234',
          email: 'info@phxcatcafe.org',
          website: 'https://phxcatcafe.org/',
          cats: {
            create: [
              {
                name: 'Reeses',
                sex: 'F',
                age: 6,
                breed: 'Domestic Shorthair',
                color: 'Tortie',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Angus',
                sex: 'M',
                age: 3,
                breed: 'Domestic Shorthair',
                color: 'Tabby',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Midna',
                sex: 'F',
                age: 3,
                breed: 'Domestic Shorthair',
                color: 'Tortie',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Lilo',
                sex: 'F',
                age: 2,
                breed: 'Domestic Shorthair',
                color: 'Tortie',
                status: 'ADOPTED',
              },
              {
                name: 'Stitch',
                sex: 'M',
                age: 2,
                breed: 'Domestic Shorthair',
                color: 'Black',
                status: 'ADOPTED',
              },
              {
                name: 'Turkey',
                sex: 'M',
                age: 5,
                breed: 'Domestic Shorthair',
                color: 'Black',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Pastrimi',
                sex: 'M',
                age: 2,
                breed: 'Domestic Shorthair',
                color: 'Black',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Salami',
                sex: 'F',
                age: 2,
                breed: 'Domestic Shorthair',
                color: 'Black',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Prosciutto',
                sex: 'F',
                age: 2,
                breed: 'Domestic Shorthair',
                color: 'Black',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Carrot',
                sex: 'F',
                age: 5,
                breed: 'Domestic Shorthair',
                color: 'Orange',
                status: 'TRAPPED_RELEASED',
              },
              {
                name: 'Hery',
                sex: 'M',
                age: 4,
                breed: 'Domestic Shorthair',
                color: 'Orange',
                status: 'TRAPPED_RELEASED',
              },
            ],
          },
        },
      });
      return `Initialization complete: created default org with id ${defaultOrg.id}`;
    }
    return 'Initialization complete: data already present';
  }
}
