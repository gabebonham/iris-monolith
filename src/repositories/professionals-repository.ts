import { prisma } from "@/lib/prisma";
import { CreateProfessionalDto } from "../modules/dashboard/dtos/create-professional-dto";
import { Prisma, professionals } from "../generated/prisma/client";

export async function createProfessional(data: CreateProfessionalDto): Promise<professionals | null> {
    return await prisma.professionals.create({
        data: {
            clinic_id: data.clinicId,
            professional_type_id: data.professionalTypeId,
            user_id: data.userId,
            document_number: data.documentNumber,
            council_number: data.councilNumber,
            council_state: data.councilState,
            is_active: data.isActive,
        }
    })
}
const professionalInclude = {
    users: true,
    professional_types: true,
    shifts: true,
} satisfies Prisma.professionalsInclude;

export type ProfessionalWithRelations = Prisma.professionalsGetPayload<{
    include: typeof professionalInclude;
}>;

export async function findProfessionals(): Promise<ProfessionalWithRelations[] | null> {
    return prisma.professionals.findMany({ include: professionalInclude });
}