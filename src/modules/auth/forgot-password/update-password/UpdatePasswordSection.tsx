'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ArrowLeft, ArrowRight, Eye, EyeClosed, Home, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function UpdatePasswordSection({ setSection }: { setSection: (value: string) => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  return (

      <div className="flex flex-col gap-4 w-full py-12">
        <div className="space-y-2">
          <Lock className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
          <p className="text-primary font-bold text-xs">RECUPERAÇÃO DE SENHA</p>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl lg:text-4xl font-extrabold">Crie uma nova senha</h1>
          <p className="text-xs text-muted-foreground lg:text-sm lg:text-semibold">Escolha uma nova senha para voltar a acessar sua conta.</p>
        </div>
        <form action="">
          <div className="space-y-4">
            <div>
              <Field>
                <FieldLabel htmlFor="password" className="text-xs font-bold lg:text-sm">Senha</FieldLabel>
                <InputGroup>
                  <InputGroupInput type={showPassword ? 'text' : 'password'} id="password" name="password" className="text-sm" />
                  <InputGroupAddon align="inline-start">
                    <Lock className="size-3" />
                  </InputGroupAddon>
                  <InputGroupAddon align="inline-end">
                    {showPassword ? <Eye onClick={() => setShowPassword(false)} /> : <EyeClosed onClick={() => setShowPassword(true)} />}
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </div>
            <div>
              <Field>
                <FieldLabel htmlFor="password" className="text-xs font-bold lg:text-sm">Confirmar Senha</FieldLabel>
                <InputGroup>
                  <InputGroupInput type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" name="confirmPassword" className="text-sm" />
                  <InputGroupAddon align="inline-start">
                    <Lock className="size-3" />
                  </InputGroupAddon>
                  <InputGroupAddon align="inline-end">
                    {showConfirmPassword ? <Eye onClick={() => setShowConfirmPassword(false)} /> : <EyeClosed onClick={() => setShowConfirmPassword(true)} />}
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </div>
          </div>
        </form>
        <div className="py-2">
          <Button onClick={() => setSection('send-code')} className={'py-5 w-full cursor-pointer'}>
            <span>Atualizar</span>
          </Button>
        </div>
        <div className="flex justify-start">
          <Link className="flex items-center gap-2 text-primary font-bold text-xs" href={'/login'}><ArrowLeft className="size-4" /> Voltar ao Login</Link>
        </div>
    </div>
  );
}
