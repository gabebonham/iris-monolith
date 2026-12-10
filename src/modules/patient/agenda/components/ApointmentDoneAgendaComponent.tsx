import { ScrollArea } from "@/components/ui/scroll-area";
import ApointmentDoneAgendaCard from "./ApointmentDoneAgendaCard";

export default function ApointmentDoneAgendaComponent() {
    return (
        <div>
            <ScrollArea className={'h-96'}>
                <div className="space-y-4 py-2 px-2">
                    <ApointmentDoneAgendaCard />
                    <ApointmentDoneAgendaCard />
                    <ApointmentDoneAgendaCard />
                    <ApointmentDoneAgendaCard />
                    <ApointmentDoneAgendaCard />
                    <ApointmentDoneAgendaCard />
                    <ApointmentDoneAgendaCard />
                </div>
            </ScrollArea>
        </div>
    )
}