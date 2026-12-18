'use server'
import { findRoleByUserId } from "../repositories/roles-repository";
import { createUser, findUserByEmail } from "../repositories/users-repository";
import { CreateUserDto } from "../modules/auth/dtos/create-user-dto";
import { LoginDto } from "../modules/auth/schemas/login-schema";
import bcrypt from 'bcryptjs'
import { cookies } from "next/headers";
import { generateToken } from "./jwt-service";

export async function login({ email, password }: LoginDto) {
    const user = await findUserByEmail(email)
    if (!user) {
        throw Error('Dados incorretos.')
    }
    const isValid = await bcrypt.compare(password, user?.password_hash)

    if (!user || !isValid) {
        throw new Error('Dados inválidos')
    }

    const role = await findRoleByUserId(user.id)

    if (!role) {
        throw Error('Usuário sem role.')
    }

    const token = await generateToken({
        clinicId: user.clinic_id,
        roles: [role.code],
        userId: user.id
    })

    return {
        succcess: true,
        data: token
    }
}

export async function register({ name, email, password, clinicId }: CreateUserDto) {
    const user = await createUser({
        clinicId,
        email,
        name,
        password: await bcrypt.hash(password, 12)
    })

    return {
        success: true,
        data: user
    }
}

export async function logout(){
    const cookieStore = await cookies()

    cookieStore.delete('access_token')
}