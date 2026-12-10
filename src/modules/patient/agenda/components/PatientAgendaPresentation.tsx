'use client'

import { User as UserIcon } from "lucide-react"

export default function PatientAgendaPresentation() {
    return (
        <div className="">
            <div className="space-y-3">
                <div className="flex items-center text-xs gap-2 text-primary font-bold">
                    <UserIcon className="size-4" />
                    <h4 className="tracking-widest">
                        SUA PROGRAMAÇÃO
                    </h4>
                </div>
                <div>
                    <h1 className="font-extrabold text-3xl">Agenda de cuidado</h1>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Confira quem vai vir, os horários e os atendimentos que já foram realizados.</p>
                </div>
            </div>
        </div>
    )
}