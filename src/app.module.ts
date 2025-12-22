import { Module } from "@nestjs/common";
import { PrismaModule } from "./database/prisma.module";
import { WorkflowModule } from "./modules/workflow/workflow.module";
import { NodeModule } from "./modules/node/node.module";

@Module({
  imports: [PrismaModule, WorkflowModule, NodeModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
