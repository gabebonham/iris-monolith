import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import WhosComingAgendaComponent from "./WhosComingAgendaComponent";
import ApointmentDoneAgendaComponent from "./ApointmentDoneAgendaComponent";

export default function PatientAgendaMenuComponent() {
    return (
        <Tabs defaultValue="next" className="w-full">
            <ScrollArea className='overflow-y-hidden h-12'>
            <TabsList>
                <TabsTrigger value="next" className='px-8'>
                    <span>Próximos</span>
                </TabsTrigger>
                <TabsTrigger value="weekdone" className='px-8'>
                    <span>Realizados da Semana</span>
                </TabsTrigger>
            </TabsList>
            </ScrollArea>
            <TabsContent value="next">
                <WhosComingAgendaComponent />
            </TabsContent>
            <TabsContent value="weekdone">
                <ApointmentDoneAgendaComponent />
            </TabsContent>
        </Tabs>
    )
}