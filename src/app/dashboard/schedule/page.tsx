import SchedulePageContent from "@/src/modules/dashboard/schedule/SchedulePageContent";
import { getClinic } from "@/src/modules/dashboard/services/clinics-service";

export default async function DashboardSchedulePage() {
    const clinic = await getClinic('123')
    return (
        <SchedulePageContent city={clinic.city} clinicName={clinic.name}/>
    )
}