import { professional_types, professionals, shifts, users } from "../generated/prisma/client";
import { mapGeneric } from "../mappers/generic-mapper";
import { ProfessionalModel } from "../models/professional";
import { ProfessionalTypeModel } from "../models/professional-type";
import { ShiftModel } from "../models/shift";
import { UserModel } from "../models/user";
import { CreateProfessionalDto } from "../modules/dashboard/dtos/create-professional-dto";
import { createProfessional, findProfessionals, ProfessionalWithRelations } from "../repositories/professionals-repository";

export async function postProfessional(data: CreateProfessionalDto): Promise<ProfessionalModel | null> {
    const result = await createProfessional(data)
    return mapGeneric<professionals, ProfessionalModel>(result)
}
export async function getProfessionals(): Promise<ProfessionalModel[] | null> {
    const result = await findProfessionals()
    return result?.map(mapProfessional) as ProfessionalModel[]
}
function mapProfessional(professionalRaw: ProfessionalWithRelations) {
    const professional = mapGeneric<professionals, ProfessionalModel>(professionalRaw)
    const user = mapGeneric<users, UserModel>(professionalRaw.users)
    const professionalType = mapGeneric<professional_types, ProfessionalTypeModel>(professionalRaw.professional_types)
    const shifts = professionalRaw.shifts.map(shiftRaw=>mapGeneric<shifts, ShiftModel>(shiftRaw))
    return {
        ...professional,
        user,
        professionalType,
        shifts
    }
}
