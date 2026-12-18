export type CreateUserDto = {
    email: string;
    name: string;
    password: string;
    clinicId: string;
    phone?: string;
};