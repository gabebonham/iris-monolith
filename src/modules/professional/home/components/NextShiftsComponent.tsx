import { ScrollArea } from "@/components/ui/scroll-area";
import NextShiftCardComponent from "./NextShiftCardComponent";

export default function NextShiftsComponent() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="font-bold text-xl">Próximos plantões</h1>
                <span className="text-xs bg-sidebar-accent/50 text-primary font-bold rounded-full px-2 py-1 bg-">2 AGENDADOS</span>
            </div>
            <div className="flex flex-col gap-4">
                <NextShiftCardComponent />
                <NextShiftCardComponent />
                <NextShiftCardComponent />
            </div>
        </div>
    )
}