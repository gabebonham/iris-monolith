import { users } from "../generated/prisma/client";
import { mapGeneric } from "../mappers/generic-mapper";
import { UserModel } from "../models/user";
import { CreateUserDto } from "../modules/auth/dtos/create-user-dto";
import { createUser } from "../repositories/users-repository";

export async function postUser(data: CreateUserDto): Promise<UserModel | null> {
    const result = await createUser(data)
    return mapGeneric<users, UserModel>(result)
}