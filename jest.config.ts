// jest.config.ts
export default {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testMatch: ['**/test/**/*.spec.ts', '**/test/**/*.e2e-spec.ts'],
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  testEnvironment: 'node',
  transformIgnorePatterns: ['/node_modules/'],
  // Evita que o Jest tente carregar o client ESM gerado do Prisma (que usa import.meta),
  // usando em vez disso um mock simplificado apenas para testes.
  moduleNameMapper: {
    '^\\.\\./prisma/generated/client/client$':
      '<rootDir>/test/mocks/prisma-client.mock.ts',
    '^src/prisma/generated/client/client$':
      '<rootDir>/test/mocks/prisma-client.mock.ts',
  },
  verbose: true,
};
