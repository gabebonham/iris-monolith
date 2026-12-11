"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import ReportCardComponent from "./ReportCardComponent"

export default function PaymentsPresentationComponent({ clinicName, city }: { clinicName: string, city: string }) {
    const uppercaseClinicName = clinicName.toUpperCase()
    const uppercaseCity = city.toUpperCase()
    const date = new Date()
    const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1)

    const month = nextMonth.toLocaleDateString("pt-BR", { month: "long" })
    return (
        <div className="space-y-4">
            <h4 className="text-primary text-xs font-bold">{uppercaseClinicName} · {uppercaseCity}</h4>
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold">Pagamentos</h1>
                <p className="text-sm text-muted-foreground">Conferência dos plantões e previsão de repasses da equipe.</p>
            </div>
            <div className="flex items-center gap-2">
                <Button className='cursor-pointer bg-transparent text-black border-muted-foreground/30 shadow'>
                    <Download />
                    <span>Exportar Relatório</span>
                </Button>
            </div>
            <div className="w-full rounded-xl gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                <div className="w-full flex justify-center">
                    <ReportCardComponent title={"Previsão de " + month} description="Folha estimada do mês" value={24160} />
                </div>
                <div className="w-full flex justify-center">
                    <ReportCardComponent title="Pagamentos realizados" description="Conferidos pela equipe" value={18640} />
                </div>
                <div className="w-full flex justify-center">
                    <ReportCardComponent title="A pagar" description="Repasses programados" value={5520} />
                </div>
                <div className="w-full flex justify-center">
                    <ReportCardComponent title="Em conferência" description="Profissionais com pendências" value={3} />
                </div>
            </div>
        </div>
    )
}
