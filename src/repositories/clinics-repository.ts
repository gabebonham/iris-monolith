import { prisma } from "@/lib/prisma";
import type { clinics } from "@/src/generated/prisma/client";
import { CreateClinicDto } from "../modules/auth/dtos/create-clinic-dto";
import { UpdateClinicDto } from "../modules/auth/dtos/update-clinic-dto";

export async function createClinic({ defaultLateToleranceMinutes, documentNumber, name, email, uf, city }: CreateClinicDto): Promise<clinics> {
    return await prisma.clinics.create({
        data: {
            name,
            email,
            uf,
            city,
            default_late_tolerance_minutes: defaultLateToleranceMinutes,
            document_number: documentNumber
        },
    });
}

export async function findClinicById(id: string): Promise<clinics | null> {
    return await prisma.clinics.findFirst({
        where: {
            id
        }
    });
}

export async function updateClinic(id: string, { defaultLateToleranceMinutes, documentNumber, name }: UpdateClinicDto): Promise<clinics> {
    return await prisma.clinics.update({
        where: {
            id
        },
        data: {
            name,
            default_late_tolerance_minutes: defaultLateToleranceMinutes,
            document_number: documentNumber
        },
    });
}