import { SidebarProvider } from "@/components/ui/sidebar";
import { getCurrentUser } from "@/lib/get-current-user";
import { DashboardSidebarComponent } from "@/src/modules/dashboard/components/DashboardSidebarComponent";
import DashboardHeaderComponent from "@/src/modules/dashboard/components/DashboardHeaderComponent";
import { getClinic } from "@/src/modules/dashboard/services/clinics-service";

export const instant = false;

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const tokenPayload = await getCurrentUser();

    if (!tokenPayload) {
        return <div>error</div>
    }
    const clinic = getClinic(tokenPayload.clinicId)
    return (
        <SidebarProvider>
            <DashboardSidebarComponent
                city={clinic.city}
                clinicName={clinic.name}
            />
            <div className="flex-1">
                <DashboardHeaderComponent />
                <div className="pt-12">
                {children}
                </div>
            </div>
        </SidebarProvider>
    );
}