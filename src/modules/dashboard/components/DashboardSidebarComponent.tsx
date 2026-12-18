'use client'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { logout } from "@/src/services/auth-service";

import { Blocks, Calendar, Clock, DollarSign, Home, LogOut, Settings, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const items = [
    {
        title: "Visão Geral",
        url: "/dashboard/general",
        segment: "general",
        icon: Blocks,
    },
    {
        title: "Escala",
        url: "/dashboard/schedule",
        segment: "schedules",
        icon: Calendar,
    },
    {
        title: "Plantões e Ponto",
        url: "/dashboard/shifts",
        segment: "shifts",
        icon: Clock,
    },
    {
        title: "Pacientes",
        url: "/dashboard/patients",
        segment: "pacients",
        icon: Home,
    },
    {
        title: "Profissionais",
        url: "/dashboard/professionals",
        segment: "professionals",
        icon: Users,
    },
    {
        title: "Pagamentos",
        url: "/dashboard/payments",
        segment: "payments",
        icon: DollarSign,
    },
    {
        title: "Configurações",
        url: "/dashboard/configurations",
        segment: "settings",
        icon: Settings,
    },
];
export function DashboardSidebarComponent({ clinicName, city }: { clinicName: string, city: string }) {
    const pathname = usePathname();
    const router = useRouter()
    const handleLogout = async () => {
        await logout()
        router.replace('/login')
    }
    return (
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center gap-2 px-2 pt-4">
                    <Image alt="Iris logo" src={'/assets/iris-light.png'} width={128} height={128} className="h-auto w-20" />
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel><p className="p-2">OPERAÇÃO</p></SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-4 font-semibold p-2">
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        render={<Link href={item.url} />}
                                        isActive={pathname === item.url}
                                        className="focus-visible:ring-0 focus-visible:ring-offset-0"
                                    >
                                        <item.icon />
                                        <span>{item.title}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <div className="flex items-center justify-between">
                    <div className="p-4 space-y-2">
                        <div className="flex items-center gap-2">
                            <Home className="size-5" />
                            <h1 className="font-bold">{clinicName}</h1>
                        </div>
                        <p className="text-xs text-sidebar-muted">Unidade {city}</p>
                    </div>
                    <div className="px-5">
                        <LogOut className="size-5 cursor-pointer" onClick={handleLogout} />
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}