'use client'
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building, Home, Mail } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { registerClinicAction } from "../actions/register-clinic-action";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function RegisterClinicPageContent() {
  const items = [
    { label: 'RS', value: 'Rio Grande do Sul' },
    { label: 'SP', value: 'São Paulo' },
    { label: 'RJ', value: 'Rio de Janeiro' }
  ]
  const [uf, setUf] = useState('')
  const router = useRouter();

  const [state, formAction, pending] = useActionState(
    registerClinicAction,
    { success: false }
  )

  useEffect(() => {
    if (state.success) {
      router.replace('/review-clinic-registration')
    } else if (state.message){
      toast(state.message)
    }
  }, [state, router])

  return (
    <div className="px-6 py-6 lg:flex lg:items-stretch h-full">
      <div className="w-full flex flex-col items-center justify-center lg:w-1/2 ">
        <div className="flex items-center gap-2">
          <Image alt="Iris logo" src={'/assets/iris-dark.png'} width={128} height={128} className="h-auto w-24" />
        </div>
        <form action={formAction} className="flex flex-col gap-2 w-full py-12 lg:w-3/5">
          <div className="space-y-2">
            <Building className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
            <p className="text-primary font-bold text-xs">ETAPA 1/2</p>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold lg:text-4xl">Cadastre sua clínica</h1>
            <p className="text-xs text-muted-foreground lg:text-sm lg:font-semibold">Informe os dados da clínica para criar seu espaço de gestão.</p>
          </div>
          <div>
            <div className="space-y-2">
              <div>
                <Field>
                  <Label htmlFor="clinicName" className="text-xs font-bold lg:text-sm" >Nome da clínica</Label>
                  <Input id="clinicName" name="clinicName" className="text-sm" />
                </Field>
              </div>
              <div>
                <Field>
                  <Label htmlFor="defaultLateToleranceMinutes" className="text-xs font-bold lg:text-sm" >Tolerância de ponto (min)</Label>
                  <Input id="defaultLateToleranceMinutes" type='number' name="defaultLateToleranceMinutes" className="text-sm" />
                </Field>
              </div>
              <div>
                <Field>
                  <Label htmlFor="documentNumber" className="text-xs font-bold lg:text-sm" >CNPJ</Label>
                  <Input id="documentNumber" name="documentNumber" className="text-sm" />
                </Field>
              </div>
              <div>
                <Field>
                  <FieldLabel htmlFor="clinicEmail" className="text-xs font-bold lg:text-sm" >Email da clínica</FieldLabel>
                  <InputGroup>
                    <InputGroupInput id="clinicEmail" name="clinicEmail" className="text-sm" />
                    <InputGroupAddon align="inline-start">
                      <Mail className="size-3" />
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-full">
                  <Field>
                    <Label htmlFor="city" className="text-xs font-bold lg:text-sm" >Cidade</Label>
                    <Input id="city" name="city" className="text-sm" />
                  </Field>
                </div>
                <div className="w-full">
                  <Field className="w-full">
                    <FieldLabel htmlFor="uf" className="text-xs font-bold lg:text-sm">UF</FieldLabel>
                    <Select items={items} value={uf} onValueChange={(v) => setUf(v ?? '')}>
                      <SelectTrigger id="uf" className="w-full">
                        <SelectValue placeholder="Selecione" />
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
                    <input type="hidden" name="uf" value={uf} />
                  </Field>
                </div>
              </div>
            </div>
          </div>
          <div className="py-4">
            {pending ?
              <div className="w-full h-full flex items-center justify-center pt-4">
                <div className="spinner !w-5 !h-5"></div>
              </div> :
              <Button type="submit" className={'py-5 w-full cursor-pointer'} disabled={pending}>
                <span>Revisar</span>
              </Button>
            }
          </div>
        </form>
      </div>
      <div className="w-1/2 hidden lg:flex justify-center flex-1">
        <Image alt="Home admin preview" src={'/assets/creating-clinic-details.jpeg'} className="h-auto w-auto" width={680} height={680} />
      </div>
    </div>
  );
}
