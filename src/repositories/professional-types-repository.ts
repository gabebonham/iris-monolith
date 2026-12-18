import { prisma } from "@/lib/prisma";
import { professional_types } from "../generated/prisma/client";

export async function findProfessionalTypes(): Promise<professional_types[]>{
    return await prisma.professional_types.findMany()
}