import { Body, Controller, Inject, Post } from "@nestjs/common";
import { WorkflowService } from "./workflow.service";
import { ZodValidationPipe } from "../utils/validation";
import { CreateWorkflowDto, CreateWorkflowSchema } from "./dtos/CreateWorkflowSchema";

@Controller("workflows")
export class WorkflowController {
  constructor(
    @Inject(WorkflowService)
    private readonly workflowService: WorkflowService
  ) {}

  @Post()
  async create(
    @Body(new ZodValidationPipe(CreateWorkflowSchema))
    body: CreateWorkflowDto
  ) {
    const workflow = await this.workflowService.createWorkflow(body);

    return {
      success: true,
      data: workflow,
    };
  }
}
