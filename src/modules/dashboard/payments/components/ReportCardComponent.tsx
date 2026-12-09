"use client"

import { Card } from "@/components/ui/card"
interface Props {
    title: string
    description: string
    value: number
}
export default function ReportCardComponent({
    title,
    description,
    value
}: Props) {
    return (
        <Card className="w-full h-min">
            <div className="px-4 py-1 flex gap-2 flex-col">
                <div>
                    <p className="text-muted-foreground text-xs font-bold">{title}</p>
                </div>
                <div>
                    <h1 className="text-2xl font-extrabold">R$ {value}</h1>
                </div>
                <div>
                    <p className="text-muted-foreground text-xs">{description}</p>
                </div>
            </div>
        </Card>
    )
}
