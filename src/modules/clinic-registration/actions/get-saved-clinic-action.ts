'use server'
import { cookies } from "next/headers";
import { jwtDecrypt } from "jose";
import { ResultDto } from "@/src/dtos/result-dto";
import { createHash } from 'node:crypto'

const secret = process.env.JWT_SECRET
if (!secret) throw new Error('JWT_SECRET not configured')

const secretKey = createHash('sha256').update(secret).digest() 

export async function extractClinicPayload(): Promise<ResultDto<{
    defaultLateToleranceMinutes: number,
    documentNumber: string,
    name: string,
    city: string,
    email: string,
    uf: string,
}>> {
    const cookieStore = await cookies()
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
        city: string,
        uf: string,
        email: string,
    }>(clinicToken, secretKey)

    return {
        success: true,
        data: payload
    }
}
