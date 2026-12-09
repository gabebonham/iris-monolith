import ProfessionalsPageContent from "@/src/modules/dashboard/professionals/ProfessionalsPageContent";
import { getClinic } from "@/src/modules/dashboard/services/clinics-service";

export default async function DashboardProfessionalsPage() {
    const clinic = await getClinic('123')
    return (
        <ProfessionalsPageContent city={clinic.city} clinicName={clinic.name}/>
    )
}