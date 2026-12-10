'use client'
import { Card } from "@/components/ui/card";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function WhosComingCard() {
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
    const currentMonth = date.toLocaleDateString("pt-BR", { month: 'short' })
    return (
        <Card className="rounded-2xl">
            <div className="space-y-4 px-4">
                <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center w-min h-min box-content pt-1 pb-2 px-4 bg-shift-badge-foreground/50 rounded-2xl">
                        <p className="font-extrabold text-lg">{currentDate}</p>
                        <p className="text-primary text-xs font-extrabold">{currentMonth}</p>
                    </div>
                    <div className="">
                        <h4 className="text-lg font-bold">
                            Sara Almeida
                        </h4>
                        <p className="text-xs text-muted-foreground">Enfermeira</p>
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-xs flex items-center gap-2"><Clock className="size-3"/>09:00-15:00 · Assistência diária</p>
                </div>
                <div className="pb-2 px-2">
                    <Link href="" className="font-bold text-primary text-xs flex items-center w-full justify-between">Ver Perfil Profissional <ArrowRight className="size-4"/></Link>
                </div>
            </div>
        </Card>
    )
}