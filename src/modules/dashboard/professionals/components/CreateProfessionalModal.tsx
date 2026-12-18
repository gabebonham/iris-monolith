'use client'
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProfessionalTypeModel } from "@/src/models/professional-type"
import { ReactElement, useActionState, useEffect, useState } from "react"
import { createProfessionalAction } from "../actions/create-professional-action"
import { toast } from "sonner"

const items = [
    { label: 'RS', value: 'Rio Grande do Sul' },
    { label: 'SP', value: 'São Paulo' },
    { label: 'RJ', value: 'Rio de Janeiro' }
]

export function SelectPosition({ types }: { types: ProfessionalTypeModel[] }) {
    const [position, setPosition] = useState('')
    const itemsMapped = types.map(type => ({
        label: type.name,
        value: type.id,
    }))
    return (
        <>
            <Select items={itemsMapped} value={position} onValueChange={(v) => setPosition(v ?? '')}>
                <SelectTrigger id="professionalTypeId" className="w-full">
                    <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {itemsMapped.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
            <input type="hidden" name="professionalTypeId" value={position} />
        </>
    )
}

export default function CreateProfessionalModal({ btn, types }: { btn: ReactElement, types: ProfessionalTypeModel[] }) {
    const [uf, setUf] = useState('')
    const [open, setOpen] = useState(false)
    const [state, formAction, pending] = useActionState(
        createProfessionalAction,
        { success: false }
    )

    useEffect(() => {
        if (state.success) {
            setOpen(false)
            toast.success('Profissional criado com sucesso')
        } else if (state.message) {
            toast(state.message)
        }
    }, [state])

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={btn} />
            <DialogContent className="sm:max-w-sm">
                <form action={formAction} className="sm:max-w-sm space-y-2">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold">Novo Profissional</DialogTitle>
                    </DialogHeader>
                    <Field>
                        <Label htmlFor="name">Nome completo</Label>
                        <Input id="name" name="name" />
                    </Field>
                    <Field>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" />
                    </Field>
                    <Field>
                        <Label htmlFor="password">Senha</Label>
                        <Input id="password" name="password" />
                    </Field>
                    <div className="flex items-center gap-2">
                        <Field>
                            <Label htmlFor="councilNumber">councilNumber</Label>
                            <Input id="councilNumber" name="councilNumber" />
                        </Field>
                        <Field className="w-full">
                            <FieldLabel htmlFor="councilState" className="text-xs lg:text-sm">councilState</FieldLabel>
                            <Select items={items} value={uf} onValueChange={(v) => setUf(v ?? '')}>
                                <SelectTrigger id="councilState" className="w-full">
                                    <SelectValue placeholder="Selecione" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {items.map((item) => (
                                            <SelectItem key={item.label} value={item.label}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            <input type="hidden" name="councilState" value={uf} />
                        </Field>

                    </div>
                    <Field>
                        <Label htmlFor="documentNumber">documentNumber</Label>
                        <Input id="documentNumber" name="documentNumber" />
                    </Field>
                    <div className="flex items-center gap-2">
                        <Field>
                            <Label htmlFor="professionalTypeId">Categoria profissional</Label>
                            <SelectPosition types={types} />
                        </Field>
                        <Field>
                            <Label htmlFor="phone">Telefone</Label>
                            <Input id="phone" name="phone" />
                        </Field>
                    </div>
                    <DialogFooter className="flex-row items-center gap-2">
                        <DialogClose render={<Button className='w-1/2 cursor-pointer' variant="outline">Cancelar</Button>} />
                        {pending ?
                            <div className="!w-1/2"><div className="spinner !w-5 !h-5" /></div> :
                            <Button disabled={pending} type="submit" className='w-1/2 cursor-pointer'>Criar</Button>
                        }
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}