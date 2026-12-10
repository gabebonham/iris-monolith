'use server'

import { cookies } from 'next/headers'
import { generateToken } from '@/lib/jwt'
import { loginSchema } from '../../schemas/login-schema'
import { ADMIN_USER_MOCK, PATIENT_USER_MOCK, PROFESSIONAL_USER_MOCK } from '@/src/mocks/user-mock'

export async function loginAction(
    prevState: { success: boolean; error?: string },
    formData: FormData
) {
    const data = {
        email: formData.get('email'),
        password: formData.get('password'),
    }

    const validation = loginSchema.safeParse(data)

    if (!validation.success) {
        return {
            success: false,
        }
    }

    const { email, password } = validation.data

    let user = null
    if (email.includes('admin')) {
        user = ADMIN_USER_MOCK
    } else if (email.includes('patient')) {
        user = PATIENT_USER_MOCK
    } else if (email.includes('professisonal')) {
        user = PROFESSIONAL_USER_MOCK
    } else {
        return {
            success: false
        }
    }
    if (!user) {
        return {
            success: false
        }
    }
    // Simulação de autenticação
    const token = await generateToken({
        userId: user.id,
        clinicId: user.clinicId,
        roles: user.roles,
    })

    const cookieStore = await cookies()

    cookieStore.set('access_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24,
    })

    return {
        success: true,
    }
}