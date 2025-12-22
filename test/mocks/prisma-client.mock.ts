export class PrismaClient {
  // Aceita qualquer parâmetro de construção, mas não faz nada com ele
  constructor(..._args: any[]) {}

  workflow = {
    // Por padrão, não existe workflow com o mesmo nome
    findUnique: async (_args: any) => null,
    // Cria um workflow "fake" apenas para o teste
    create: async (args: any) => ({
      id: 'mock-workflow-id',
      name: args?.data?.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
  };

  async $connect() {
    // no-op para testes
  }

  async $disconnect() {
    // no-op para testes
  }
}


