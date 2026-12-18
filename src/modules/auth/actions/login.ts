'use server'

import { cookies } from 'next/headers'
import { loginSchema } from '../schemas/login-schema'
import { login } from '../../../services/auth-service'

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
            message: validation.error.issues.map(issue=>issue.message).join('\n')
        }
    }

    const { email, password } = validation.data

    try {
        const result = await login({
            email, password
        })

        if (!result.succcess) {
            throw Error('Erro ao fazer login.')
        }

        const cookieStore = await cookies()

        cookieStore.set('access_token', result.data, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24,
        })

        return {
            success: true,
        }

    } catch (e: unknown) {

        return {
            success: false,
            message: e instanceof Error ? e.message : 'Erro ao fazer login',
        }
    }
}