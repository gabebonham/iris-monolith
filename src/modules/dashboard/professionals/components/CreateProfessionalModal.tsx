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
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ReactElement } from "react"
const items = [
    { label: "Todos status", value: null },
    { label: "Disponível", value: "available" },
    { label: "Em plantão", value: "onshift" },
    { label: "Em férias", value: "onvocation" },
]

export function SelectPosition() {
    return (
        <Select  id="position" name="position" items={items}>
            <SelectTrigger className="w-full max-w-48 bg-white">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Status</SelectLabel>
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

export default function CreateProfessionalModal({ btn }: { btn: ReactElement }) {
    return (
        <Dialog>
            <form>
                <DialogTrigger render={btn} />
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold">Novo Profissional</DialogTitle>
                    </DialogHeader>
                    <Field>
                        <Label htmlFor="name">Nome completo</Label>
                        <Input id="name" name="name" />
                    </Field>
                    <div className="flex items-center gap-2">
                        <Field>
                            <Label htmlFor="position">Categoria profissional</Label>
                            <SelectPosition />
                        </Field>
                        <Field>
                            <Label htmlFor="phone">Telefone</Label>
                            <Input id="phone" name="phone" />
                        </Field>
                    </div>
                    <Field>
                        <Label htmlFor="street">Bairro</Label>
                        <Input id="street" name="street" />
                    </Field>
                    <Field>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" />
                    </Field>
                    <DialogFooter className="flex-row items-center gap-2">
                        <DialogClose render={<Button className='w-1/2 cursor-pointer' variant="outline">Cancelar</Button>} />
                        <Button type="submit" className='w-1/2 cursor-pointer'>Criar</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}