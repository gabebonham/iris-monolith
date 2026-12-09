'use client'
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { ArrowRight, Eye, EyeClosed, Home, Lock, Mail, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPageContent() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  return (
    <div className="px-6 py-6 lg:flex lg:items-stretch h-full ">
      <div className="w-full flex flex-col items-center justify-center  lg:w-1/2 ">
        <div className="flex items-center gap-2">
          <Image alt="Iris logo" src={'/assets/iris-logo.png'} width={128} height={128} className="size-6 lg:size-10" />
          <h1 className="text-lg font-semibold">Iris</h1>
        </div>
        <div className="lg:w-3/5 w-full">
          <div className="flex flex-col gap-4 w-full py-12">
            <div className="space-y-2">
              <User className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
              <p className="text-primary font-bold text-xs">PRIMEIRO ACESSO</p>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold lg:text-4xl">Crie sua conta</h1>
              <p className="text-xs text-muted-foreground lg:text-sm lg:font-semibold">Crie seu acesso para começar a configurar sua clínica.</p>
            </div>
            <form action="">
              <div className="space-y-2">
                <div>
                  <Field>
                    <Label htmlFor="name" className="text-xs font-bold lg:text-sm">Nome</Label>
                    <Input id="name" name="name" className="text-sm" />
                  </Field>
                </div>
                <div>
                  <Field>
                    <FieldLabel htmlFor="email" className="text-xs font-bold lg:text-sm">Email</FieldLabel>
                    <InputGroup>
                      <InputGroupInput id="email" name="email" className="text-sm" />
                      <InputGroupAddon align="inline-start">
                        <Mail className="size-3" />
                      </InputGroupAddon>
                    </InputGroup>
                  </Field>
                </div>
                <div>
                  <Field>
                    <FieldLabel htmlFor="password" className="text-xs font-bold lg:text-sm">Senha</FieldLabel>
                    <InputGroup>
                      <InputGroupInput type={showPassword ? 'text' : 'password'} id="password" name="password" className="text-sm" />
                      <InputGroupAddon align="inline-start">
                        <Lock className="size-3" />
                      </InputGroupAddon>
                      <InputGroupAddon align="inline-end">
                        {showPassword ? <Eye className="cursor-pointer" onClick={() => setShowPassword(false)} /> : <EyeClosed className="cursor-pointer" onClick={() => setShowPassword(true)} />}
                      </InputGroupAddon>
                    </InputGroup>
                  </Field>
                </div>
                <div>
                  <Field>
                    <FieldLabel htmlFor="confirmPassword" className="text-xs font-bold lg:text-sm">Confirmar Senha</FieldLabel>
                    <InputGroup>
                      <InputGroupInput type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" name="confirmPassword" className="text-sm" />
                      <InputGroupAddon align="inline-start">
                        <Lock className="size-3" />
                      </InputGroupAddon>
                      <InputGroupAddon align="inline-end">
                        {showConfirmPassword ? <Eye className="cursor-pointer" onClick={() => setShowConfirmPassword(false)} /> : <EyeClosed className="cursor-pointer" onClick={() => setShowConfirmPassword(true)} />}
                      </InputGroupAddon>
                    </InputGroup>
                  </Field>
                </div>
              </div>
            </form>
            <div className="py-4">
              <Link href={'/register-clinic'} className={'text-sm py-3 w-full flex items-center gap-2 bg-primary text-white justify-center rounded-lg'}>
                <span>Avançar</span>
                <ArrowRight className='size-4' />
              </Link>
            </div>
            <div>
              <p className="text-xs text-center">Já tem conta? <Link href={'/login'} className="text-primary font-bold ">Fazer login</Link></p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-1/2 hidden lg:flex justify-center flex-1  ">
        <Image alt="Home admin preview" src={'/assets/auth-details.png'} className="h-auto w-auto" width={680} height={680} />
      </div>
    </div>
  );
}
