import { ArrowLeft, ArrowRight, Clock, File, LogOut, MapPin } from "lucide-react";
import Link from "next/link";
import TodayDateComponent from "../../dashboard/components/TodayDateComponent";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function ProfessinalShiftsPageContent() {
    return (
        <div className="py-20 px-5 space-y-6 w-screen">
            <div>
                <Link className="flex items-center gap-4 text-sm text-muted-foreground" href={'/professional'}><ArrowLeft className="size-4" /><span>Meus plantões</span></Link>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <div className="text-primary font-bold tracking-widest text-xs">
                        <TodayDateComponent upperCase />
                    </div>
                    <span className="text-xs text-primary font-bold bg-shift-badge-foreground px-2 py-1 rounded-full">Programado</span>
                </div>
                <h1 className="text-3xl font-extrabold">Marta Ferreira</h1>
                <p className="text-sm text-muted-foreground">Atedimento domiciliar</p>
            </div>
            <div className="space-y-4">
                <Separator />
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Clock className="size-4 text-primary " />
                        <p className="text-sm ">10:00–16:00 · 6 horas</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-primary" />
                        <p className="text-sm ">Vila Mariana, São Paulo</p>
                    </div>
                </div>
                <Separator />
            </div>
            <div className="space-y-6">
                <h2 className="text-lg font-extrabold">Registro de Ponto</h2>
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <p className="text-muted-foreground">Entrada</p>
                        <p className="font-bold">Não Registrada</p>
                    </div>
                    <Separator />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <p className="text-muted-foreground">Saída</p>
                        <p className="font-bold">Não Registrada</p>
                    </div>
                    <Separator />
                </div>
                <div>
                    <Button className={'w-full py-5'}><LogOut /> <span>Registrar Plantão</span></Button>
                </div>

            </div>
            <div className="space-y-6">
                <Separator />
                <div>
                    <Link className="flex items-center justify-between" href={'/professional/medical-record/123'}>
                        <div className="flex items-center gap-2 text-primary">
                            <File className="size-4" />
                            <span className="font-semibold text-sm">Abrir prontuário</span>
                        </div>
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
                <Separator />
            </div>
            <div className="space-y-4">
                <h2 className="text-lg font-extrabold">Observações do plantão</h2>
                <Textarea className="bg-white text-sm" placeholder="Observações do atendimento..." />
                <Button>Salvar observações</Button>
            </div>
        </div>
    )
}