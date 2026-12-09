"use client"

import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowRight, MapPin } from "lucide-react"

export default function PatientCardComponent() {
    return (
        <Card className="w-full h-min">
            <div className="px-4 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="box-content text-primary font-extrabold p-3 rounded-lg bg-shift-badge-foreground/50 ">MF</span>
                        <div>
                            <p className="font-bold">Marta Ferriera</p>
                            <p className="text-xs">Enfermeira</p>
                        </div>
                    </div>
                    <div>
                        <ArrowRight className="size-4" />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-4"/> <p className="text-xs">Nonoai, Porto Alegre</p>
                </div>
                <div>
                    <Separator />
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs rounded-full font-extrabold bg-secondary text-primary px-2 py-1">Disponível</span>
                    <p className="text-muted-foreground text-xs">12 plantões no mês</p>
                </div>
            </div>
        </Card>
    )
}
