import { SidebarProvider } from "@/components/ui/sidebar";
import { getCurrentUser } from "@/lib/get-current-user";
import { DashboardSidebarComponent } from "@/src/modules/dashboard/components/DashboardSidebarComponent";
import DashboardHeaderComponent from "@/src/modules/dashboard/components/DashboardHeaderComponent";
import { CLINIC_MOCK } from "@/src/mocks/clinic-mock";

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
    
    const clinic = CLINIC_MOCK

    return (
        <SidebarProvider>
            <DashboardSidebarComponent
                city={clinic.city}
                clinicName={clinic.name}
            />
            <div className="flex-1">
                <DashboardHeaderComponent />
                <div className="pt-8">
                {children}
                </div>
            </div>
        </SidebarProvider>
    );
}