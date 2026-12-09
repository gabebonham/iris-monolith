import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres").max(24, "Senha deve ter no máximo 24 caracteres"),
});

export type LoginDto = z.infer<typeof loginSchema>;