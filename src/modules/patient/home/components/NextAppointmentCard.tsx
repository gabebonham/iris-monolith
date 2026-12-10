import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";

export default function NextAppointmentCard() {
    return (
        <Card className="px-4 space-y-3 bg-linear-to-tr to-sidebar-hover/90 from-sidebar text-white rounded-3xl">
            <div className="flex items-center justify-between w-full">
                <h4 className="text-xs font-bold text-shift-badge-foreground">PRÓXIMO ATENDIMENTO</h4>
                <span className="bg-primary rounded-full px-2 text-xs py-1">Confirmado</span>
            </div>
            <div className="flex items-center gap-3">
                <div className="bg-primary p-3 rounded-xl text-xl bg-sidebar-accent text-primary font-extrabold">SA</div>
                <div className="space-y-1">
                    <h1 className="text-xl font-bold">Sara Almeida</h1>
                    <p className="text-xs text-shift-badge-foreground">Técnica de enfermagem</p>
                </div>
            </div>
            <div className="text-xs space-y-2 text-shift-badge-foreground">
                <p className="flex items-center gap-2">
                    <Calendar className="size-4" />
                    <span className="text-white">Quarta-feira, 08 de julho</span>
                </p>
                <p className="flex items-center gap-2">
                    <Clock className="size-4" />
                    <span className="text-white">10:00-16:00</span>
                </p>
                <p className="flex items-center gap-2">
                    <MapPin className="size-4" />
                    <span className="text-white">Vila Mariana, São Paulo</span>
                </p>
            </div>
            <div>
                <Button className={'w-full py-5 bg-sidebar-accent text-sidebar'}>
                    <span>Conhecer o profissional</span>
                    <ArrowRight />
                </Button>
            </div>
        </Card>
    )
}