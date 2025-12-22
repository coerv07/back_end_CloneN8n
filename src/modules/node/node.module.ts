import { Module } from "@nestjs/common";
import { NodeController } from "./node.controller";
import { NodeService } from "./node.service";
import { PrismaService } from "../../database/prisma.service";

@Module({
  controllers: [NodeController],
  providers: [NodeService, PrismaService],
})
export class NodeModule {}
