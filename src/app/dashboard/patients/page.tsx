import PatientsPageContent from "@/src/modules/dashboard/patients/PatientsPageContent";
import { getClinic } from "@/src/modules/dashboard/services/clinics-service";

export default async function DashboardPatientsPage() {
    const clinic = await getClinic('123')
    return (
        <PatientsPageContent city={clinic.city} clinicName={clinic.name}/>
    )
}