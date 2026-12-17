import { prisma } from "@/lib/prisma";
import type { password_reset_codes } from "@/src/generated/prisma/client";

export async function createPasswordResetCode(code: string, validUtil: Date, userId: string): Promise<password_reset_codes> {
    return await prisma.password_reset_codes.create({
        data: {
            code_hash: code,
            valid_until: validUtil,
            users: {
                connect: {
                    id: userId
                }
            }
        },
    });
}

export async function findPasswordResetCodeById(id: string): Promise<password_reset_codes | null> {
    return await prisma.password_reset_codes.findFirst({
        where: {
            id
        }
    });
}

export async function deletePasswordResetCode(id: string): Promise<password_reset_codes> {
    return await prisma.password_reset_codes.delete({
        where: {
            id
        },
    });
}