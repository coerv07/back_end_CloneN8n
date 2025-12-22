// dtos/create-workflow.schema.ts
import { z } from "zod";

export const CreateWorkflowSchema = z.object({
  name: z
    .string({ error: "O nome é obrigatório" })
    .min(1, "O nome é obrigatório")
    .transform((val) => val.toUpperCase()), // transforma para uppercase
});

// Tipo TypeScript derivado do schema
export type CreateWorkflowDto = z.infer<typeof CreateWorkflowSchema>;
