'use client'

import { User as UserIcon } from "lucide-react"
import TodayDateComponent from "../../../dashboard/components/TodayDateComponent"
import { User } from "@/src/models/user"

export default function PatientHomePresentation({ user }: { user: User }) {
    return (
        <div className="">
            <div className="space-y-3">
                <div className="flex items-center text-xs gap-2 text-primary font-bold">
                    <UserIcon className="size-4" />
                    <h4 className="tracking-widest">
                        <TodayDateComponent applyWeekDay upperCase />
                    </h4>
                </div>
                <div>
                    <h1 className="font-extrabold text-3xl">Olá, {user.name}!</h1>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Acompanhe quem vai cuidar de você e mantenha seus atendimentos organizados.</p>
                </div>
            </div>
        </div>
    )
}