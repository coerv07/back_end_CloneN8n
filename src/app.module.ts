import { Module } from '@nestjs/common';
import { PrismaModule } from './database/prisma.module';
import { WorkflowModule } from './workflow/workflow.module';


@Module({
  imports: [PrismaModule, WorkflowModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
