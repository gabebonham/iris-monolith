import { getClinic } from "@/src/modules/dashboard/services/clinics-service";
import ShiftsPageContent from "@/src/modules/dashboard/shifts/ShiftsPageContent";

export default async function DashboardShiftsPage(){
    const clinic = await getClinic('123')
    return (
        <ShiftsPageContent city={clinic.city} clinicName={clinic.name}/>
    )
}