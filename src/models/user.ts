export interface UserModel {
    id: string
    clinicId: string
    name: string
    email: string
    roles: string[]
    password: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
}