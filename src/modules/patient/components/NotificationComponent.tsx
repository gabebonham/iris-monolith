import { Card } from "@/components/ui/card";
import { Dot, MailAlert } from "lucide-react";

export default function NotificationComponent() {
    return (
        <Card className="bg-shift-badge-foreground/20 border border-sidebar-accent-foreground/10">
            <div className="px-2 flex items-start gap-2">
                <div>
                    <MailAlert className="text-primary size-4 box-content p-2 rounded-lg bg-shift-badge-foreground/70" />
                </div>
                <div className="space-y-1">
                    <h1 className="text-xs font-extrabold">Repasse disponível para revisão</h1>
                    <p className="text-xs">O demonstrativo de junho está pronto para conferência.</p>
                    <p className="text-xs text-primary font-extrabold">HOJE, 08:30</p>
                </div>
                <div>
                    <Dot className="text-primary size-8" />
                </div>
            </div>
        </Card>
    )
}