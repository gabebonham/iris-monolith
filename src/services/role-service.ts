import { prisma } from "@/lib/prisma";

export async function getRoleByCode(code: string) {
    return await prisma.roles.findFirst({
        where: {
            code
        }
    })
}