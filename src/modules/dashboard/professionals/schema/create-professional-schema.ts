import { z } from "zod";

export const createProfessionalSchema = z.object({
  name: z.string(),
  email: z.email('Email inválido.'),
  phone: z.string(),
  professionalTypeId: z.uuid(),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres").max(24, "Senha deve ter no máximo 24 caracteres"),
  documentNumber: z.string().min(11, "CPF deve conter 11 caracteres.").max(11, "CPF deve conter 11 caracteres."),
  councilNumber: z.string(),
  councilState: z.string().min(2, 'UF deve ter duas letras').max(2, 'UF deve ter duas letras'),
});

export type CreateProfessionalZod = z.infer<typeof createProfessionalSchema>;