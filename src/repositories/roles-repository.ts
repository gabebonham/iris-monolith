import { prisma } from "@/lib/prisma";
import type { roles, user_roles } from "@/src/generated/prisma/client";

export async function findRoleByCode(code: string): Promise<roles | null> {
    return await prisma.roles.findFirst({
        where: {
            code
        },
    });
}
export async function findRoleByUserId(userId: string): Promise<roles | null> {
    return await prisma.roles.findFirst({
        where: {
            user_roles: { some: { user_id: userId } },
        },
    });
}

export async function createUserRole(roleId: string, userId: string): Promise<user_roles> {
    return await prisma.user_roles.create({
        data: {
            role_id: roleId,
            user_id: userId
        },
    });
}