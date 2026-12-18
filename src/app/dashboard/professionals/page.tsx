import { CLINIC_MOCK } from "@/src/mocks/clinic-mock";
import ProfessionalsPageContent from "@/src/modules/dashboard/professionals/ProfessionalsPageContent";

export default async function DashboardProfessionalsPage() {
    const clinic = CLINIC_MOCK
    return (
        <ProfessionalsPageContent city={clinic.city} clinicName={clinic.name}/>
    )
}