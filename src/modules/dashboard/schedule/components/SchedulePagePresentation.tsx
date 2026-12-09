import { Calendar, Plus } from "lucide-react";
import TodayDateComponent from "../../components/TodayDateComponent";
import CreateShiftModal from "./CreateShiftModal";
import { Button } from "@/components/ui/button";

export default function SchedulePagePresentation({ clinicName, city }: { clinicName: string, city: string }) {
    const uppercaseClinicName = clinicName.toUpperCase()
    const uppercaseCity = city.toUpperCase()
    return (
        <div className="space-y-4">
            <h4 className="text-primary text-xs font-bold">{uppercaseClinicName} · {uppercaseCity}</h4>
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold">Escala</h1>
                <p className="text-sm text-muted-foreground">Organize os atendimentos e a cobertura da semana.</p>
            </div>
            <div className="flex items-center gap-2">
                <CreateShiftModal btn={
                    <Button>
                        <Plus className="size-4" />
                        <span>Novo Plantão</span>
                    </Button>
                } />
            </div>
        </div>
    )
}