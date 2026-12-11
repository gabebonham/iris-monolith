'use client'

import { useSidebar } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import Image from "next/image";
import NotificationDropDownComponent from "./NotificationDropDownComponent";

export default function DashboardHeaderComponent() {
    const { toggleSidebar } = useSidebar();

    return (
        <header className="sticky top-0 z-50 flex w-full min-w-0 items-center justify-between bg-white px-5 py-3 lg:px-6 lg:py-2 border-b border-b-primary/20">

            <div className="shrink-0">
                <Menu
                    className="size-4 cursor-pointer text-brand-mark-foreground"
                    onClick={toggleSidebar}
                />
            </div>

            <div className="shrink-0">
                <Image
                    alt="Iris logo"
                    src="/assets/iris-dark.png"
                    width={128}
                    height={128}
                    className="h-auto w-16"
                />
            </div>

            <div className=" shrink-0">
                <NotificationDropDownComponent />
            </div>

        </header>
    );
}