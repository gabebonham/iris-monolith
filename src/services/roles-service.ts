import { roles } from "../generated/prisma/client";
import { mapGeneric } from "../mappers/generic-mapper";
import { RoleModel } from "../models/role";
import { findRoleByCode } from "../repositories/roles-repository";

export async function getRoleByCode(code: string): Promise<RoleModel | null> {
    const result = await findRoleByCode(code)
    return mapGeneric<roles, RoleModel>(result)
}