import { prisma } from "@/lib/prisma";
import type { users } from "@/src/generated/prisma/client";
import { UpdateUserDto } from "../modules/auth/dtos/update-user-dto";
import { CreateUserDto } from "../modules/auth/dtos/create-user-dto";

export async function createUser({ clinicId, email, name, password }: CreateUserDto): Promise<users> {
    return await prisma.users.create({
        data: {
            email,
            full_name: name,
            password_hash: password,
            clinics: { connect: { id: clinicId } },
        },
    });
}

export async function findUserByEmail(email: string): Promise<users | null> {
    return await prisma.users.findFirst({
        where: {
            email,
        }
    });
}

export async function updateUser(id: string, { password }: UpdateUserDto): Promise<users> {
    return await prisma.users.update({
        where: {
            id
        },
        data: {
            password_hash: password,
        },
    });
}