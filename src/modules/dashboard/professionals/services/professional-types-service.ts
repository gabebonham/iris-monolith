import { professional_types } from "@/src/generated/prisma/client";
import { mapGeneric } from "@/src/mappers/generic-mapper";
import { ProfessionalTypeModel } from "@/src/models/professional-type";
import { findProfessionalTypes } from "@/src/repositories/professional-types-repository";

export async function getProfessionalTypes(): Promise<ProfessionalTypeModel[]> {
    const professionalTypes = await findProfessionalTypes()
    const mapped = professionalTypes.map(type => mapGeneric<professional_types, ProfessionalTypeModel>(type)) as ProfessionalTypeModel[]
    return mapped
}