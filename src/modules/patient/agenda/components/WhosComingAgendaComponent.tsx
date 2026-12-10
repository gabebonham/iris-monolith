import { ScrollArea } from "@/components/ui/scroll-area";
import WhosComingAgendaCard from "./WhosComingAgendaCard";

export default function WhosComingAgendaComponent() {
    return (
        <div>
            <ScrollArea className={'h-96'}>
                <div className="space-y-4 py-2 px-2">
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                    <WhosComingAgendaCard />
                </div>
            </ScrollArea>
        </div>
    )
}