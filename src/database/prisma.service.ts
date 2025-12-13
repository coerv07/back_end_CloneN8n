import { Injectable, Logger } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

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
