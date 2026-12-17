'use client'

import { Calendar } from "lucide-react"
import TodayDateComponent from "../../../dashboard/components/TodayDateComponent"
import { User } from "@/src/models/user"

export default function ProfessionalHomePresentation({ user }: { user: User }) {
    return (
        <div className="">
            <div className="space-y-3">
                <div className="flex items-center text-xs gap-2 text-primary font-bold">
                    <Calendar className="size-4" />
                    <h4 className="tracking-widest">
                        <TodayDateComponent applyWeekDay upperCase />
                    </h4>
                </div>
                <div>
                    <h1 className="font-extrabold text-3xl">Olá, {user.name}!</h1>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Veja seus próximos atendimentos e registre o ponto pelo plantão.</p>
                </div>
            </div>
        </div>
    )
}