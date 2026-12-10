import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowRight } from "lucide-react";
import WhosComingCard from "./WhosComingCard";

export default function WhosComingComponent() {
    return (
        <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
                <div className="w-fit w-3/5 space-y-1">
                    <h4 className="font-bold w-fit text-xl">Quem vai vir</h4>
                    <p className="text-xs text-muted-foreground">Seus próximos atendimentos agendados</p>
                </div>
                <div className="w-2/5">
                    <a href="" className="flex gap-4 items-center text-xs text-primary font-semibold"><span>Ver todos</span> <ArrowRight className="size-4"/> </a>
                </div>
            </div>
            <div>
                <ScrollArea className={'h-96'}>
                    <div className="space-y-4 py-2 px-3">
                        <WhosComingCard/>
                        <WhosComingCard/>
                        <WhosComingCard/>
                        <WhosComingCard/>
                        <WhosComingCard/>
                        <WhosComingCard/>
                        <WhosComingCard/>
                        <WhosComingCard/>
                    </div>
                </ScrollArea>
            </div>
        </div>
    )
}