import { Body, Controller, Inject, Post } from "@nestjs/common";
import { CreateNodeSchema, NodeResponseDto, type CreateNodeDto } from "./dtos/node.schema";
import { ZodValidationPipe } from "../../utils/validation";
import { NodeService } from "./node.service";

@Controller("/node")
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
}
