'use client'
import { Calendar, Clock, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ProfessionalBottomMenuComponent() {
    const pathname = usePathname();
    return (
        <div className="fixed bottom-0 left-0 z-50 w-full border-t bg-background text-muted-foreground bg-white">
            <nav className="flex items-center justify-around py-2 px-4">
                <Link href={'/patient/home'} className={pathname.includes('home')?'flex flex-col items-center gap-1 py-3 rounded-xl text-primary font-bold w-1/2 bg-shift-badge-foreground':'flex flex-col items-center gap-1 w-1/2 py-3 bg-transparent'}>
                    <Home className="size-3.5" />
                    <span className="text-xs">Início</span>
                </Link>
                <Link href={'/patient/agenda'}  className={pathname.includes('agenda')?'flex flex-col items-center gap-1 py-3 rounded-xl text-primary font-bold w-1/2 bg-shift-badge-foreground':'flex flex-col items-center  w-1/2 gap-1 py-3 bg-transparent'}>
                    <Calendar className="size-3.5" />
                    <span className="text-xs">Agenda</span>
                </Link>
            </nav>
        </div>
    )
}