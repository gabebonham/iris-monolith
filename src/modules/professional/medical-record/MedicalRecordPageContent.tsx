import { ArrowLeft, File } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function MedicalRecordPageContent() {
    return (
        <div className="py-20 px-5 space-y-6 w-screen">
            <div>
                <Link className="flex items-center gap-4 text-sm text-muted-foreground" href={'/professional'}><ArrowLeft className="size-4" /><span>Meus plantões</span></Link>
            </div>

            <div className="space-y-2">
                <div className="text-primary font-bold tracking-widest text-xs">
                    <h4>PRONTUÁRIO</h4>
                </div>
                <h1 className="text-3xl font-extrabold">Marta Ferreira</h1>
                <p className="text-sm text-muted-foreground">78 anos · Atedimento domiciliar</p>
            </div>
            <div className="space-y-6 py-4">
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <p className="text-muted-foreground">Região</p>
                        <p className="font-bold">Vila Mariana</p>
                    </div>
                    <Separator />
                </div>
            </div>
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <File className="text-primary size-5" />
                    <h2 className="text-lg font-extrabold">Cuidados do atendimento</h2>
                </div>
                <div className="space-y-4">
                    <div className="text-sm space-y-2">
                        <p className="font-bold">Conforto e mobilidade</p>
                        <p className="text-muted-foreground">Auxílio nas atividades diárias e nas mudanças de posição, conforme o plano individual.</p>
                    </div>
                    <Separator />
                </div>
                <div className="space-y-4">
                    <div className="text-sm space-y-2">
                        <p className="font-bold">Alimentação e hidratação</p>
                        <p className="text-muted-foreground">Acompanhar a aceitação alimentar e registrar observações do atendimento.</p>
                    </div>
                    <Separator />
                </div>
                <div className="space-y-4">
                    <div className="text-sm space-y-2">
                        <p className="font-bold">Acompanhamento</p>
                        <p className="text-muted-foreground">Registrar sinais vitais e intercorrências conforme orientação da equipe responsável.</p>
                    </div>
                    <Separator />
                </div>
                <div className="space-y-4">
                    <div className="text-sm space-y-2">
                        <p className="font-bold">Contato responsável</p>
                        <p className="text-muted-foreground">Carolina Ferreira</p>
                        <p className="text-primary">(11) 98842-1036</p>
                    </div>
                    <Separator />
                </div>
            </div>
        </div>
    )
}