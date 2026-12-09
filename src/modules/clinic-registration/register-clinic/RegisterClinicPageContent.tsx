'use client'
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Building, Home, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function RegisterClinicPageContent() {
  const items = [
    { label: 'RS', value: 'Rio Grande do Sul' },
    { label: 'SP', value: 'São Paulo' },
    { label: 'RJ', value: 'Rio de Janeiro' }
  ]
  return (
    <div className="w-full flex flex-col items-center justify-center px-6 py-6 ">
      <div className="flex items-center gap-2">
        <Home className="size-5 p-2 box-content text-primary rounded-lg bg-primary/20 " />
        <h1 className="text-lg font-semibold">Iris</h1>
      </div>
      <div className="flex flex-col gap-4 w-full py-12">
        <div className="space-y-2">
          <Building className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
          <p className="text-primary font-bold text-xs">ETAPA 1/2</p>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold">Cadastre sua clínica</h1>
          <p className="text-xs text-muted-foreground">Informe os dados da clínica para criar seu espaço de gestão.</p>
        </div>
        <form action="">
          <div className="space-y-2">
            <div>
              <Field>
                <Label htmlFor="clinicName" className="text-xs font-bold" >Nome da clínica</Label>
                <Input id="clinicName" name="clinicName" className="text-sm" />
              </Field>
            </div>
            <div>
              <Field>
                <FieldLabel htmlFor="clinicEmail" className="text-xs font-bold" >Email da clínica</FieldLabel>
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
                  <Label htmlFor="city" className="text-xs font-bold" >Cidade</Label>
                  <Input id="city" name="city" className="text-sm" />
                </Field>
              </div>
              <div className="w-full">
                <Field className="w-full">
                  <FieldLabel htmlFor="clinicEmail" className="text-xs font-bold" >UF</FieldLabel>
                  <Select items={items} >
                    <SelectTrigger className="w-full">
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
                </Field>
              </div>
            </div>
          </div>
        </form>
        <div className="py-4">
          <Link href={'/review-registration'} className={'text-sm py-3 w-full flex items-center gap-2 bg-primary text-white justify-center rounded-lg'}>
            <span>Revisar</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
