import { ProfessionalTypeModel } from "./professional-type"
import { ShiftModel } from "./shift"
import { UserModel } from "./user"

export interface ProfessionalModel {
    id: string
    userId: string
    clinicId: string
    professionalTypeId: string
    councilNumber: string
    councilState: string
    isActive: boolean
    documentNumber: string
    user?: UserModel
    professionalType?: ProfessionalTypeModel
    shifts?: ShiftModel[]
    createdAt: Date
    updatedAt: Date
}