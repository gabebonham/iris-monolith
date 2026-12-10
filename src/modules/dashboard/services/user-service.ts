import { ADMIN_USER_MOCK } from "@/src/mocks/user-mock";
import { User } from "@/src/models/user";

export function getUser(id:string): User {
    return ADMIN_USER_MOCK
}