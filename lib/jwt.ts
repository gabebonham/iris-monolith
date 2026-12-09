import 'server-only'
import { SignJWT } from 'jose'

const secret = process.env.JWT_SECRET

if (!secret) {
    throw new Error('JWT_SECRET not configured')
}

const secretKey = new TextEncoder().encode(secret)

interface TokenPayload {
    userId: string
    clinicId: string | null
    roles: string[]
}

export async function generateToken({
    userId,
    clinicId,
    roles,
}: TokenPayload) {
    return new SignJWT({
        clinicId,
        roles,
    })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(userId)
        .setIssuedAt()
        .setExpirationTime('15m')
        .sign(secretKey)
}