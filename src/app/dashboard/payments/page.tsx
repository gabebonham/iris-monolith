import PaymentsPageContent from "@/src/modules/dashboard/payments/PaymentsPageContent";
import { getClinic } from "@/src/modules/dashboard/services/clinics-service";

export default async function DashboardPaymentsPage() {
    const clinic = await getClinic('123')
    return (
        <PaymentsPageContent city={clinic.city} clinicName={clinic.name} />
    )
}