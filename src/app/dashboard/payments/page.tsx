import { CLINIC_MOCK } from "@/src/mocks/clinic-mock";
import PaymentsPageContent from "@/src/modules/dashboard/payments/PaymentsPageContent";

export default async function DashboardPaymentsPage() {
    const clinic = CLINIC_MOCK
    return (
        <PaymentsPageContent city={clinic.city} clinicName={clinic.name} />
    )
}