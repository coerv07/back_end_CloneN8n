import { z } from "zod";

export const CreateNodeSchema = z.object({
  workflowId: z.string({ error: "workflowId é obrigatório" }).min(1, "workflowId é obrigatório"),

  name: z.string({ error: "O nome é obrigatório" }).min(1, "O nome é obrigatório"),

  type: z.enum(["INITIAL"], {
    error: "Tipo do node inválido",
  }),

  position: z.object({
    x: z.number(),
    y: z.number(),
  }),

  data: z.record(z.string(), z.any()).optional(),
});
export type CreateNodeDto = z.infer<typeof CreateNodeSchema>;

export type NodeResponseDto = {
  id: string;
  workflowId: string;
  name: string;
  type: "INITIAL";
  position: { x: number; y: number };
  data?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
};
