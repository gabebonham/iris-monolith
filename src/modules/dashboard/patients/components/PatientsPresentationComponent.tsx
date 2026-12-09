"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import CreatePatientModal from "./CreatePatientModal"

export default function PatientsPresentationComponent({ clinicName, city }: { clinicName: string, city: string }) {
    const uppercaseClinicName = clinicName.toUpperCase()
    const uppercaseCity = city.toUpperCase()
    return (
        <div className="space-y-4">
            <h4 className="text-primary text-xs font-bold">{uppercaseClinicName} · {uppercaseCity}</h4>
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold">Pacientes</h1>
                <p className="text-sm text-muted-foreground">Pessoas, planos de cuidade e a equipe de cada atendimento.</p>
            </div>
            <div className="flex items-center gap-2">
                <CreatePatientModal btn={
                    <Button className='cursor-pointer'>
                        <Plus />
                        <span>Novo Paciente</span>
                    </Button>
                } />
            </div>
        </div>
    )
}
