import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, ExclamationMark } from "lucide-react";

export default function MissingSignaturesCard() {
    return (
        <Card className="px-4 rounded-3xl border-danger/30 border">
            <div className="flex items-center gap-4">
                <ExclamationMark className="bg-chart-4/30 text-warning box-content p-2 rounded-lg"/>
                <h1 className="text-base font-bold">Assinatura de atendimento</h1>
            </div>
            <div className="text-muted-foreground">
                <p className="text-xs">Você tem 3 atendimentos concluídos aguardando sua confirmação.</p>
            </div>
            <div>
                <Button className={'w-full py-5'}>
                    <span>Assinar agora</span>
                    <ArrowRight />
                </Button>
            </div>
        </Card>
    )
}