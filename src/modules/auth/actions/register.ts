'use server'

import { registerSchema } from '../schemas/register-schema';
import { EncryptJWT } from 'jose';
import { cookies } from 'next/headers';
import { createHash } from 'node:crypto'

const secret = process.env.JWT_SECRET
if (!secret) throw new Error('JWT_SECRET not configured')

const secretKey = createHash('sha256').update(secret).digest() 

export async function registerAction(
    prevState: { success: boolean; error?: string },
    formData: FormData
) {
    const data = {
        email: formData.get('email'),
        name: formData.get('name'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
    }
    const validation = registerSchema.safeParse(data)

    if (!validation.success) {
        return {
            success: false,
            message: validation.error.issues.map(issue=>issue.message).join('\n')
        }
    }

    const { name, email, password, confirmPassword } = validation.data
    if (password!=confirmPassword) {
        return {
            success: false,
            message: 'Senhas não diferentes.'
        }
    }

    const token = await new EncryptJWT({
        name,
        email,
        password,
    })
        .setProtectedHeader({ alg: 'dir', enc: 'A256GCM' })
        .setExpirationTime('30m')
        .encrypt(secretKey)

    const cookieStore = await cookies()

    cookieStore.set('register_user', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 30,
    })
    return {
        success: true
    }
}
