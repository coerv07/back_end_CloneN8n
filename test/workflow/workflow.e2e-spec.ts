// test/workflow/workflow.e2e-spec.ts
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../src/app.module';

// Mock do Prisma
class MockPrismaClient {
  workflow = {
    findUnique: async (_args: any) => null,
    create: async (args: any) => ({
      id: 'mock-workflow-id',
      name: args?.data?.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
  };

  async $connect() {}
  async $disconnect() {}
}

describe('WorkflowController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
    .overrideProvider('PrismaClient') // <- aqui você injeta o mock
    .useClass(MockPrismaClient)
    .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/workflows (POST) - deve criar um workflow', async () => {
    const workflowData = { name: 'Teste e2e Workflow' };

    const response = await request(app.getHttpServer())
      .post('/workflows')
      .send(workflowData)
      .expect(201);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body).toHaveProperty('data');
    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.name).toBe(workflowData.name); // ⚠️ use exatamente o que enviou
  });
});
