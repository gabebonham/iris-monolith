'use client'
import { useSidebar } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import Image from "next/image";
import NotificationDropDownComponent from "./NotificationDropDownComponent";

export default function DashboardHeaderComponent() {
    const { toggleSidebar } = useSidebar()

    return <header className="z-50 fixed w-full flex items-center justify-between bg-white px-5 py-3 lg:py-2 lg:px-6 border-b-primary/20 border-b-1">
        <div>
            <Menu className="size-4 cursor-pointer text-brand-mark-foreground" onClick={toggleSidebar} />
        </div>
        <div className="flex items-center gap-2">
            <Image alt="Iris logo" src={'/assets/iris-dark.png'} width={128} height={128} className="h-auto w-16" />
        </div>
        <div className="flex items-center">
            <NotificationDropDownComponent />
        </div>
    </header>
}