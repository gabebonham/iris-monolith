'use server'
import { cookies } from "next/headers";
import { jwtDecrypt } from "jose";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { createUserRole } from "@/src/repositories/roles-repository";
import { getRoleByCode } from "@/src/services/role-service";
import { createHash } from 'node:crypto'
import { register } from "../../auth/services/auth-service";
import { postClinic } from "../services/clinic-service";

const secret = process.env.JWT_SECRET
if (!secret) throw new Error('JWT_SECRET not configured')

const secretKey = createHash('sha256').update(secret).digest()

export async function completeRegistrationAction() {
    const cookieStore = await cookies()

    const clinicPayload = await extractClinicPayload(cookieStore)
    const userPayload = await extractUserPayload(cookieStore)

    if (!clinicPayload.data) {
        return {
            success: false,
            message: 'Clínica salva inválida.'
        }
    }

    if (!userPayload.data) {
        return {
            success: false,
            message: 'Usuário salvo inválido.'
        }
    }

    const clinic = await postClinic({
        defaultLateToleranceMinutes: clinicPayload.data?.defaultLateToleranceMinutes!,
        documentNumber: clinicPayload.data?.documentNumber!,
        name: clinicPayload.data?.name!,
        email: clinicPayload.data?.email!,
        uf: clinicPayload.data?.uf!,
        city: clinicPayload.data?.city!,
    })

    const user = await register(
        {
            clinicId: clinic.id,
            email: userPayload.data?.email!,
            password: userPayload.data?.password!,
            name: userPayload.data?.name!
        })

    const role = await getRoleByCode('admin')

    if (!role) {
        return {
            success: false,
            message: 'Role inválida.'
        }
    }
    await createUserRole(role?.id, user.data.id)
    return {
        success: true
    }
}

async function extractClinicPayload(cookieStore: ReadonlyRequestCookies) {
    const clinicCookie = cookieStore.get('register_clinic')

    if (!clinicCookie) {
        return {
            success: false,
            message: 'Cadastre a clínica.'
        }
    }

    const clinicToken = clinicCookie?.value

    const { payload } = await jwtDecrypt<{
        defaultLateToleranceMinutes: number,
        documentNumber: string,
        name: string,
        email: string,
        uf: string,
        city: string,
    }>(clinicToken, secretKey)

    return {
        success: true,
        data: payload
    }
}

async function extractUserPayload(cookieStore: ReadonlyRequestCookies) {
    const userCookie = cookieStore.get('register_user')

    if (!userCookie) {
        return {
            success: false,
            message: 'Primeiro cadastre-se.'
        }
    }

    const userToken = userCookie?.value

    const { payload } = await jwtDecrypt<{
        name: string
        email: string
        password: string
    }>(userToken, secretKey)

    return {
        success: true,
        data: payload
    }
}