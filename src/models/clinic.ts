export interface Clinic {
    id: string
    name: string
    email: string
    city: string
    uf: string
    documentNumber: string
    timezone: string
    defaultLateToleranceMinutes: number
    createdAt: Date
    updatedAt: Date
}