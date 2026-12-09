import { Calendar } from "lucide-react";
import TodayDateComponent from "../../components/TodayDateComponent";

export default function ShiftsPagePresentation({ clinicName, city }: { clinicName: string, city: string }) {
    const uppercaseClinicName = clinicName.toUpperCase()
    const uppercaseCity = city.toUpperCase()
    return (
        <div className="space-y-4">
            <h4 className="text-primary text-xs font-bold">{uppercaseClinicName} · {uppercaseCity}</h4>
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold">Plantões e ponto</h1>
                <p className="text-sm text-muted-foreground">Acompanhe entradas, saídas e as ocorrências de cada atendimento.</p>
            </div>
            <div className="flex items-center gap-2">
                <Calendar className="text-primary size-4"/>
                <div className="text-sm font-bold">
                    <TodayDateComponent  />
                </div>
            </div>
        </div>
    )
}