import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { type CreateNodeDto } from "./dtos/node.schema";

@Injectable()
export class NodeService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async createNode(dto: CreateNodeDto) {
    const node = await this.prisma.node.create({
      data: {
        workflowId: dto.workflowId,
        name: dto.name,
        type: dto.type,
        position: dto.position,
        data: dto.data ?? {},
      },
    });

    return {
      id: node.id,
      workflowId: node.workflowId,
      name: node.name,
      type: node.type,
      position: node.position as { x: number; y: number },
      data: (node.data ?? {}) as Record<string, any>,
      createdAt: node.createdAt,
      updatedAt: node.updatedAt,
    };
  }

  public async findNodesByWorkflow(workflowId: string) {
    const nodes = await this.prisma.node.findMany({
      where: { workflowId },
    });

    return nodes.map((node) => ({
      id: node.id,
      workflowId: node.workflowId,
      name: node.name,
      type: node.type,
      position: node.position as { x: number; y: number },
      data: (node.data ?? {}) as Record<string, any>,
      createdAt: node.createdAt,
      updatedAt: node.updatedAt,
    }));
  }
}
