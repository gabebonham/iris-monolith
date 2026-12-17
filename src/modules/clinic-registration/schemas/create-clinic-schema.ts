import { z } from "zod";

export const createClinicSchema = z.object({
  defaultLateToleranceMinutes: z.coerce.number().int().min(1).max(999),
  name: z.string(),
  email: z.email('Email inválido.'),
  city: z.string(),
  uf: z.string(),
  documentNumber: z.string().min(14, "CNPJ deve conter 14 caracteres.").max(14, "CNPJ deve conter 14 caracteres."),
});

export type CreateClinicDto = z.infer<typeof createClinicSchema>;