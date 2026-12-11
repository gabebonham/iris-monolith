"use client"

import TodayDateComponent from "../../components/TodayDateComponent"
import { ArrowRight, Calendar } from "lucide-react"
import Link from "next/link"

export default function GeneralPresentationComponent() {
    return (
        <div className="space-y-4 md:flex md:item-center md:justify-between">
            <div className="space-y-4">
                <div className="text-xs text-primary font-bold flex items-center gap-2">
                    <Calendar className="size-4" />
                    <TodayDateComponent />
                </div>
                <div>
                    <h1 className="font-extrabold text-3xl">
                        Visão geral da operação
                    </h1>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Acompanhe a cobertura da escala, os plantões e as pendências da clínica.</p>
                </div>
            </div>
            <div className="md:flex md:items-center ">
                <Link href={'/dashboard/schedule'} className="md:px-6 md:w-fit w-full text-white flex items-center gap-2 justify-center bg-primary rounded-lg text-sm py-2">
                    <span>Abrir escala</span>
                    <ArrowRight className="size-4" />
                </Link>
            </div>
        </div>
    )
}
