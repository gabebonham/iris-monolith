'use client'
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, FilePen, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ApointmentDoneAgendaCard() {
    const [date, setDate] = useState<Date | null>(null);

    useEffect(() => {
        setDate(new Date());
    }, []);

    if (!date) {
        return (
            <div className="animate-pulse">
                Carregando...
            </div>
        );
    }
    const currentDate = date.getDate()
    const currentMonthShort = date.toLocaleDateString("pt-BR", { month: 'short' })
    const currentWeekDayLong = date.toLocaleDateString("pt-BR", { weekday: 'long' })
    return (
        <Card className="rounded-2xl p-4">
            <div className="space-y-4 ">
                <div className="flex items-start gap-2">
                    <div className="flex flex-col items-center w-min h-min box-content pt-2 pb-3 px-4 bg-shift-badge-foreground/50 rounded-2xl">
                        <p className="font-extrabold text-lg">{currentDate}</p>
                        <p className="text-primary text-xs font-extrabold">{currentMonthShort}</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-primary">
                                {currentWeekDayLong}
                            </h4>
                            <span className="px-2 py-1 font-bold text-warning rounded-full bg-chart-4/20 text-xs">Aguardando assinatura</span>
                        </div>
                        <p className="text-xs flex items-center font-bold gap-2">09:00-15:00 · Assistência diária</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="size-4" /><span>Vila Mariana, Porto Alegre</span></p>
                    </div>
                </div>

                <Separator />

                <div className="flex items-center gap-4">

                    <div className="flex flex-col items-center w-min h-min box-content p-3 font-extrabold bg-shift-badge-foreground/50 rounded-2xl">
                        SA
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-sm font-bold">
                            Sara Almeida
                        </h4>
                        <p className="text-xs text-muted-foreground">Enfermeira</p>
                        <div className="">
                            <Link href="" className="font-semibold text-primary text-xs flex items-center w-full justify-between">Ver Perfil Profissional <ArrowRight className="size-4" /></Link>
                        </div>
                    </div>
                </div>
                <Separator />
                <div>
                    <Button><FilePen /><span>Assinar Atendimento</span></Button>
                </div>
            </div>
        </Card>
    )
}