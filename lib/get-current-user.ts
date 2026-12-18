'use server'
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
interface TokenPayload {
    id: string
    clinicId: string
    roles: string[]
}
export async function getCurrentUser():Promise<TokenPayload | null> {
    const token = (await cookies()).get('access_token')?.value
    const secret = process.env.JWT_SECRET

    if (!secret || !token) return null

    const secretKey = new TextEncoder().encode(secret)

    try {
        const { payload } = await jwtVerify(token, secretKey, {
            algorithms: ['HS256'],
        })

        return {
            id: payload.sub,
            clinicId: payload.clinicId,
            roles: payload.roles,
        } as TokenPayload
    } catch {
        return null
    }
}