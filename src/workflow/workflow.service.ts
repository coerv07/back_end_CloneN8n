import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class WorkflowService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  async createWorkflow(data: { name: string }) {
    const exists = await this.prisma.workflow.findUnique({
      where: { name: data.name },
    });

    if (exists) {
      throw new BadRequestException(
        `Workflow com nome "${data.name}" já existe`
      );
    }

    return this.prisma.workflow.create({
      data: { name: data.name },
    });
  }
}
