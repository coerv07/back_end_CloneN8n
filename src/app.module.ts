import { Module } from '@nestjs/common';
import { PrismaModule } from './database/prisma.module';
import { PrismaService } from './database/prisma.service';


@Module({
  imports: [PrismaModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule { }
