import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Clinic } from "@/src/models/clinic";
import { Building, Save } from "lucide-react";

const items = [
    { label: 'RS', value: 'Rio Grande do Sul' },
    { label: 'SP', value: 'São Paulo' },
    { label: 'RJ', value: 'Rio de Janeiro' }
]

function SelectUf() {
    return (
        <Select items={items} >
            <SelectTrigger className="w-full bg-white">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}

export default function EditClinicSection({ clinic }: { clinic: Clinic }) {
    return (
        <div>
            <div className="flex items-center gap-4 ">
                <Building className="bg-shift-badge-foreground box-content p-4 size-8 text-primary rounded-xl" />
                <div className="space-y-1">
                    <h2 className="font-extrabold text-xl">{clinic.name}</h2>
                    <p className="text-xs text-muted-foreground">Unidade {clinic.city} · Cuidado domiciliar</p>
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
                                <Label htmlFor="clinicName" className="text-xs font-bold" >Nome da clínica</Label>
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
                                <FieldLabel htmlFor="clinicEmail" className="text-xs font-bold" >Email da clínica</FieldLabel>
                                <Input id="clinicEmail" name="clinicEmail" className="text-sm bg-white" />
                            </Field>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-full">
                                <Field className="">
                                    <Label htmlFor="city" className="text-xs font-bold">Cidade</Label>
                                    <Input id="city" name="city" className="text-sm bg-white" />
                                </Field>
                            </div>
                            <div className="w-full">
                                <Field className="w-full ">
                                    <FieldLabel htmlFor="clinicEmail" className="text-xs font-bold" >UF</FieldLabel>
                                    <SelectUf />
                                </Field>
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