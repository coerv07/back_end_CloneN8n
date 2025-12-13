import { Body, Controller, Post } from "@nestjs/common";

interface CreateWorkflowDto {
    name: string;
}

@Controller('workflows')
export class WorkflowController {
    @Post()
    public async createWorkflow(@Body() body: CreateWorkflowDto) {
        console.log(body);
        return { message: 'Workflow criado', workflow: body };
    }
}
