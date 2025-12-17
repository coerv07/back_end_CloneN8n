import { Injectable, Logger } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../prisma/generated/client/client';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL as string,
    });
    super({ adapter }); // ✅ Prisma 7+ permite passar adapter
  }

  async onModuleInit() {
    await this.$connect();
    Logger.log('Prisma connected to the database');
  } 

  async onModuleDestroy() {
    await this.$disconnect();
    Logger.log('Prisma disconnected from the database');
  }
}
