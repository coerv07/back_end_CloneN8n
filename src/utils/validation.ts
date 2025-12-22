import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { ZodSchema } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema<any>) {}

  transform(value: any) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException({
        message: 'Erro de validação',
        errors: result.error.issues.map(issue => ({
          campo: issue.path[0],
          mensagem: issue.message,
        })),
      });
    }
    return result.data; // já transformado pelo Zod
  }
}
