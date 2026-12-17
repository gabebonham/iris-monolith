export type CreateClinicDto = {
    documentNumber: string;
    name: string;
    email: string;
    uf: string;
    city: string;
    defaultLateToleranceMinutes: number;
};