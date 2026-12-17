'use client'

import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowRight, Clock, MapPin } from "lucide-react"
import Link from "next/link"

export default function PresentationCardComponent() {
    return (
        <Card className="px-4 space-y-3  bg-linear-to-tr to-sidebar-hover/90 from-sidebar text-white rounded-3xl">
            <div className="space-y-3">
                <div className="flex text-sidebar-muted items-center justify-between text-xs gap-2  font-bold">
                    <h4 className="tracking-widest ">
                        PLANTÃO DE HOJE
                    </h4>
                    <span className="text-xs text-accent bg-shift-badge-foreground/10 px-2 py-1 rounded-full">Programado</span>
                </div>
                <div>
                    <h1 className="font-extrabold text-2xl">Marta Ferreira</h1>
                    <p className="text-sm text-accent">Atendimento domiciliar.</p>
                </div>
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <Clock className="size-4 text-accent" />
                        <p className="text-sm text-accent">10:00–16:00 · 6 horas</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-accent" />
                        <p className="text-sm text-accent">Vila Mariana, São Paulo</p>
                    </div>
                </div>
                <Separator className={'bg-accent/50'}/>
                <div className="space-y-2">
                    <p className="text-[12px] text-accent">Ponto de entrada ainda não registrado.</p>
                    <Link href={'/professional/shifts/123'} className={'flex justify-center rounded-lg items-center gap-2 text-sidebar font-extrabold bg-sidebar-accent w-full py-2'}><span>Abrir Plantão</span> <ArrowRight className="size-4"/></Link>
                </div>
            </div>
        </Card>
    )
}