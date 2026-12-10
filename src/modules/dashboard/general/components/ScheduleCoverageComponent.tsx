"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ScheduleCoverageComponent() {
    return (
        <Card className="p-4 pb-6 lg:h-full">
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-extrabold">Cobertura da Escala</h1>
                </div>
                <p className="text-xs text-muted-foreground w-2/3">Plantões com profissionais escalado hoje.</p>
            </div>
            <div className="flex items-end gap-2">
                <h1 className="text-3xl font-extrabold">{88}%</h1>
                <p className="text-xs text-muted-foreground">21 de 24 plantões</p>
            </div>
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-xs font-bold">Manhã</p>
                        <p className="text-muted-foreground text-xs">9 de 10</p>
                    </div>
                    <Progress value={90} className='bg-primary rounded-full' />
                </div>
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-xs font-bold">Tarde</p>
                        <p className="text-muted-foreground text-xs">8 de 10</p>
                    </div>
                    <Progress value={80} className='bg-primary rounded-full' />
                </div>
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-xs font-bold">Noite</p>
                        <p className="text-muted-foreground text-xs">4 de 10</p>
                    </div>
                    <Progress value={40} className='bg-primary rounded-full' />
                </div>
            </div>
            <div className="flex justify-start pt-2">
                <Link href={'/dashboard/schedule'} className="flex items-center gap-2 text-primary">
                    <span className="text-xs font-semibold">Ver escala completa</span>
                    <ArrowRight className="size-4"/>
                </Link>
            </div>
        </Card>
    )
}
