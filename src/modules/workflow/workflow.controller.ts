import { Body, Controller, Get, Inject, Post, Query } from "@nestjs/common";
import { WorkflowService } from "./workflow.service";
import { ZodValidationPipe } from "../../utils/validation";
import { type CreateWorkflowDto, CreateWorkflowSchema } from "./dtos/CreateWorkflowSchema";

@Controller("workflows")
export class WorkflowController {
  constructor(
    @Inject(WorkflowService)
    private readonly workflowService: WorkflowService
  ) {}

  @Post()
  public async create(
    @Body(new ZodValidationPipe(CreateWorkflowSchema))
    body: CreateWorkflowDto
  ) {
    const workflow = await this.workflowService.createWorkflow(body);

    return {
      success: true,
      data: workflow,
    };
  }

  @Get("/findall")
  public async findAll(@Query("page") page?: string, @Query("limit") limit?: string) {
    const pageNumber = page ? Number(page) : 1;
    const limitNumber = limit ? Number(limit) : 10;

    const workflows = await this.workflowService.findAllWorkflow({
      page: pageNumber,
      limit: limitNumber,
    });

    return {
      success: true,
      page: pageNumber,
      limit: limitNumber,
      data: workflows,
    };
  }
}
