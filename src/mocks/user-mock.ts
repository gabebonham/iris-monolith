import { User } from "../models/user";

export const ADMIN_USER_MOCK: User = {
    email: 'admin@gmail.com',
    password: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
    roles: ['ADMIN'],
    clinicId: '35db1c8f-48e7-412b-97e0-d66db165e011',
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    name: 'Gabriel Grote',
    id: '15f75fd8-68d3-40d0-977e-8c44a2ed428c'
}
export const PATIENT_USER_MOCK: User = {
    email: 'patient@gmail.com',
    password: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
    roles: ['PATIENT'],
    clinicId: '35db1c8f-48e7-412b-97e0-d66db165e011',
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    name: 'Gabriel Grote',
    id: '15f75fd8-68d3-40d0-977e-8c44a2ed428c'
}
export const PROFESSIONAL_USER_MOCK: User = {
    email: 'professional@gmail.com',
    password: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
    roles: ['PROFESSIONAL'],
    clinicId: '35db1c8f-48e7-412b-97e0-d66db165e011',
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    name: 'Gabriel Grote',
    id: '15f75fd8-68d3-40d0-977e-8c44a2ed428c'
}