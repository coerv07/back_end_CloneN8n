import { BadRequestException, Body, Controller, Get, Inject, Post, Query } from "@nestjs/common";
import { CreateNodeSchema, NodeResponseDto, type CreateNodeDto } from "./dtos/node.schema";
import { ZodValidationPipe } from "../../utils/validation";
import { NodeService } from "./node.service";

@Controller("/nodes")
export class NodeController {
  constructor(@Inject(NodeService) private readonly nodeservice: NodeService) {}

  @Post("/create")
  async create(@Body(new ZodValidationPipe(CreateNodeSchema)) dto: CreateNodeDto): Promise<{ success: true; data: NodeResponseDto }> {
    const node = await this.nodeservice.createNode(dto);

    return {
      success: true,
      data: node,
    };
  }
  @Get("/workflow")
  async findByWorkflow(@Query("workflowId") workflowId: string): Promise<{ success: true; data: NodeResponseDto[] }> {
    if (!workflowId) {
      throw new BadRequestException("workflowId é obrigatório");
    }
    const nodes = await this.nodeservice.findNodesByWorkflow(workflowId);
    return { success: true, data: nodes };
  }
}
