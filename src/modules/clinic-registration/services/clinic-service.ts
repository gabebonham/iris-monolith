
import { createClinic, findClinicById } from "@/src/repositories/clinics-repository";
import { CreateClinicDto } from "../../auth/dtos/create-clinic-dto";

export async function postClinic(data:CreateClinicDto){
    return await createClinic(data)
}

export async function getClinicById(id:string){
    return await findClinicById(id)
}