"use client"

import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ProfessionalModel } from "@/src/models/professional"
import { ArrowRight, MapPin } from "lucide-react"

export default function PatientCardComponent({ professional }: { professional: ProfessionalModel }) {
    return (
        <Card className="w-full h-min">
            <div className="px-4 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="box-content text-primary font-extrabold py-3 px-4 rounded-lg bg-shift-badge-foreground/50 ">{professional.professionalType?.name.charAt(0)}</span>
                        <div>
                            <p className="font-bold">{professional.user?.name}</p>
                            <p className="text-xs">{professional.professionalType?.name}</p>
                        </div>
                    </div>
                    <div>
                        <ArrowRight className="size-4" />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-4" /> <p className="text-xs">councilNumber · {professional.councilNumber}</p>
                </div>
                <div>
                    <Separator />
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs rounded-full font-extrabold bg-secondary text-primary px-2 py-1">Disponível</span>
                    <p className="text-muted-foreground text-xs">{professional.shifts?.length } plantões no mês</p>
                </div>
            </div>
        </Card>
    )
}
