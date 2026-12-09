import { CLINIC_MOCK } from "@/src/mocks/clinic-mock";
import { Clinic } from "@/src/models/clinic";

export function getClinic(id:string): Clinic {
    return CLINIC_MOCK
}