import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Save } from "lucide-react";

export default function EditNotificationsSection() {
    return (
        <div className="space-y-10">
            <div className="flex items-center gap-4 ">
                <h2 className="font-extrabold text-xl">Avisos de Operação</h2>
            </div>
            <div className="space-y-4 md:w-2/5">
                <div className="space-y-6">
                    <div className="flex items-center ">
                        <div className="w-2/3 space-y-2">
                            <h4 className="text-base font-bold">Plantões sem cobertura</h4>
                            <p className="text-xs text-muted-foreground">Paciente aguardando profissional escalado.</p>
                        </div>
                        <div className="w-1/3 flex items-center justify-center">
                            <Switch />
                        </div>
                    </div>
                    <Separator />
                    <div className="flex items-center ">
                        <div className="w-2/3 space-y-2">
                            <h4 className="text-base font-bold">Atrasos no registro de ponto</h4>
                            <p className="text-xs text-muted-foreground">Entrada não registrada no início do atendimento.</p>
                        </div>
                        <div className="w-1/3 flex items-center justify-center">
                            <Switch />
                        </div>
                    </div>
                    <Separator />
                    <div className="flex items-center ">
                        <div className="w-2/3 space-y-2">
                            <h4 className="text-base font-bold">Conferência de pagamentos</h4>
                            <p className="text-xs text-muted-foreground">Novas pendências no fechamento do mês.</p>
                        </div>
                        <div className="w-1/3 flex items-center justify-center">
                            <Switch />
                        </div>
                    </div>
                    <Separator />
                    <div className="flex items-center ">
                        <div className="w-2/3 space-y-2">
                            <h4 className="text-base font-bold">Resumo diário por e-mail</h4>
                            <p className="text-xs text-muted-foreground">Consolidado da escala e dos atendimentos.</p>
                        </div>
                        <div className="w-1/3 flex items-center justify-center">
                            <Switch />
                        </div>
                    </div>
                </div>
                <div className="py-8">
                    <Separator />
                </div>

                <div>
                    <Button className='w-full py-5'>
                        <Save />
                        <span>Salvar Alterações</span>
                    </Button>
                </div>
            </div>
        </div>
    )
}