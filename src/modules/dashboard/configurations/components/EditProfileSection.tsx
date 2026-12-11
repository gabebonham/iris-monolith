import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { User } from "@/src/models/user";
import { Building, Save } from "lucide-react";

export default function EditProfileSection({ user }: { user: User }) {
    return (
        <div>
            <div className="flex items-center gap-4 ">
                <Building className="bg-shift-badge-foreground box-content p-4 size-8 text-primary rounded-xl" />
                <div className="space-y-1">
                    <h2 className="font-extrabold text-xl">{user.name}</h2>
                    <p className="text-xs text-muted-foreground">Administrador (a)</p>
                </div>
            </div>
            <div className="py-6">
                <Separator />
            </div>
            <div className="md:w-2/5">
                <form action="">
                    <div className="space-y-2">
                        <div>
                            <Field className="">
                                <Label htmlFor="clinicName" className="text-xs font-bold" >Nome completo</Label>
                                <Input id="clinicName" name="clinicName" className="text-sm bg-white" />
                            </Field>
                        </div>
                        <div>
                            <Field className="">
                                <Label htmlFor="phone" className="text-xs font-bold">Telefone</Label>
                                <Input id="phone" name="phone" className="text-sm bg-white" />
                            </Field>
                        </div>
                        <div>
                            <Field className="">
                                <FieldLabel htmlFor="email" className="text-xs font-bold " >Email</FieldLabel>
                                <Input id="email" name="email" className="text-sm bg-white" />
                            </Field>
                        </div>
                        <div className="flex items-center py-4">
                            <div className="w-full space-y-2">
                                <h4 className="text-xs font-bold">Tema escuro</h4>
                            </div>
                            <div className=" flex items-center justify-center">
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
                </form>
            </div>
        </div>
    )
}