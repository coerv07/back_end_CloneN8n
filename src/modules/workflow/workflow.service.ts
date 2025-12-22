import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { FindAllWorkflowParams } from "./dtos/findAllWokflow";

@Injectable()
export class WorkflowService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async createWorkflow(data: { name: string }) {
    const exists = await this.prisma.workflow.findUnique({
      where: { name: data.name },
    });

    if (exists) {
      throw new BadRequestException(`Workflow com nome "${data.name}" já existe`);
    }

    return this.prisma.workflow.create({
      data: { name: data.name },
    });
  }

  public async findAllWorkflow(params: FindAllWorkflowParams) {
    const page: number = params.page ?? 1;
    const limit: number = params.limit ?? 10;
    const offset = (page - 1) * limit;

    const data = await this.prisma.$queryRawUnsafe(`
    SELECT id, "name",
    to_char("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI:SS') AS "createdAt",
    to_char("updatedAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI:SS') AS "updatedAt"
    FROM public."Workflow"
    ORDER BY "createdAt" DESC
    LIMIT ${limit} OFFSET ${offset}
      `);
    return data;
  }
}
