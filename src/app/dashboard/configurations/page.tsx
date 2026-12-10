import { getCurrentUser } from "@/lib/get-current-user";
import ConfigurationsPageContent from "@/src/modules/dashboard/configurations/ConfigurationsPageContent";
import { getClinic } from "@/src/modules/dashboard/services/clinics-service";
import { getUser } from "@/src/modules/dashboard/services/user-service";

export default async function DashboardConfigurationsPage() {
    const clinic = await getClinic('123')
    const currentUser = await getCurrentUser()    
    const user = await getUser(currentUser?.id!)
    return (
        <ConfigurationsPageContent clinic={clinic} user={user} />
    )
}