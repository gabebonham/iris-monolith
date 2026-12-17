import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NextShiftCardComponent() {
    return (
        <Link href={'/professional/shifts/123'}>
            <Card className="px-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center bg-sidebar-accent/30 rounded-xl px-2 py-1">
                            <h1 className="text-xl font-extrabold">08</h1>
                            <p className="text-xs font-bold">JUL</p>
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-bold">Marta Ferreira</h4>
                            <p className="text-xs text-muted-foreground">Qua · 10:00–16:00 · Vila Mariana</p>
                        </div>
                    </div>
                    <div>
                        <ArrowRight className="size-4" />
                    </div>
                </div>
            </Card>
        </Link>
    )
}