'use server'
import { cookies } from "next/headers";
import { createClinicSchema } from "../schemas/create-clinic-schema";
import { EncryptJWT } from "jose";
import { createHash } from 'node:crypto'

const secret = process.env.JWT_SECRET
if (!secret) throw new Error('JWT_SECRET not configured')

const secretKey = createHash('sha256').update(secret).digest() 

export async function registerClinicAction(
    prevState: { success: boolean; error?: string },
    formData: FormData
) {
    const data = {
        defaultLateToleranceMinutes: formData.get('defaultLateToleranceMinutes'),
        name: formData.get('clinicName'),
        city: formData.get('city'),
        uf: formData.get('uf'),
        email: formData.get('clinicEmail'),
        documentNumber: formData.get('documentNumber')
    }
    const validation = createClinicSchema.safeParse(data)

    if (!validation.success) {
        return {
            success: false,
            message: validation.error.issues.map(issue => issue.message).join('\n')
        }
    }

    const { 
        defaultLateToleranceMinutes,
        documentNumber, 
        name,
        email,
        uf,
        city
    } = validation.data

    const token = await new EncryptJWT({
        defaultLateToleranceMinutes,
        documentNumber,
        name,
        email,
        uf,
        city,
    })
        .setProtectedHeader({ alg: 'dir', enc: 'A256GCM' })
        .setExpirationTime('30m')
        .encrypt(secretKey)

    const cookieStore = await cookies()

    cookieStore.set('register_clinic', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 30,
    })

    return {
        success: true
    }
}
