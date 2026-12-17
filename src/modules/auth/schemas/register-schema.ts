import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("E-mail inválido"),
  name: z.string(),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres").max(24, "Senha deve ter no máximo 24 caracteres"),
  confirmPassword: z.string().min(6, "Senha deve ter pelo menos 6 caracteres").max(24, "Senha deve ter no máximo 24 caracteres"),
});

export type RegisterDtoZod = z.infer<typeof registerSchema>;