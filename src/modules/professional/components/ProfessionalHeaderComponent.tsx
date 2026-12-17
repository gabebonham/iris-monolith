'use client'
import Image from "next/image";
import NotificationDropDownComponent from "./NotificationDropDownComponent";
import { LogOut } from "lucide-react";
import { logout } from "../../dashboard/services/auth-service";
import { useRouter } from "next/navigation";

export default function ProfessionalHeaderComponent() {
    const router = useRouter()
    const handleLogout = async () => {
        await logout()
        router.replace('/login')
    }
    return <header className="z-50 fixed w-full flex items-center justify-between bg-white px-5 py-3 lg:py-2 lg:px-6 border-b-primary/20 border-b-1">
        <div>
            <LogOut className="cursor-pointer size-4 text-primary" onClick={handleLogout} />
        </div>
        <div className="flex items-center gap-2">
            <Image alt="Iris logo" src={'/assets/iris-dark.png'} width={128} height={128} className="h-auto w-16" />
        </div>
        <div className="flex items-center">
            <NotificationDropDownComponent />
        </div>
    </header>
}