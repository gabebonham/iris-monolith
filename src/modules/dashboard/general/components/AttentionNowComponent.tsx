"use client"

import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CircleAlert, ExclamationMark } from "lucide-react"

function AttentionRow() {
    return (
        <div className="bg-danger/5 text-danger rounded-lg flex items-center p-2 gap-2">
            <CircleAlert className="bg-danger/10 rounded-lg box-content p-3 size-5" />
            <div>
                <h4 className="text-danger font-bold text-xs">Helena Martins sem acompanhante</h4>
                <p className="text-xs text-muted-foreground">Plantão das 9:00</p>
            </div>
        </div>
    )
}
export default function AttentionNowComponent() {
    return (
        <Card className="p-4">
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-extrabold">Atenção agora</h1>
                    <span className="text-xs bg-danger/10 text-danger font-semibold px-2 rounded-full py-1">{3} ocorrências</span>
                </div>
                <p className="text-xs text-muted-foreground w-2/3">Ocorrências que precisam de ação da equipe.</p>
            </div>
            <div>
                <ScrollArea className='h-52'>
                    <div className='space-y-3'>
                        <AttentionRow />
                        <AttentionRow />
                        <AttentionRow />
                        <AttentionRow />
                        <AttentionRow />
                        <AttentionRow />
                    </div>
                </ScrollArea>
            </div>
        </Card>
    )
}
