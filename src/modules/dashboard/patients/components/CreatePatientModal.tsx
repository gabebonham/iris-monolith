import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ReactElement } from "react"

export default function CreatePatientModal({ btn }: { btn: ReactElement }) {
    return (
        <Dialog>
            <form>
                <DialogTrigger render={btn} />
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold">Novo Paciente</DialogTitle>
                    </DialogHeader>
                    <Field>
                        <Label htmlFor="name">Nome</Label>
                        <Input id="name" name="name" />
                    </Field>
                    <div className="flex items-center gap-2">
                        <Field>
                            <Label htmlFor="age">Idade</Label>
                            <Input id="age" name="age" />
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