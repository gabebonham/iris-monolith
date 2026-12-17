import { findRoleByUserId } from "../../../repositories/roles-repository";
import { createUser, findUserByEmail } from "../../../repositories/users-repository";
import { CreateUserDto } from "../dtos/create-user-dto";
import { LoginDto } from "../schemas/login-schema";
import { generateToken } from "./jwt-service";
import bcrypt from 'bcryptjs'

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