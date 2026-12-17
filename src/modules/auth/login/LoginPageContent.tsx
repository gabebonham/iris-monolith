'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ArrowRight, Eye, EyeClosed, Lock, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { loginAction } from "../actions/login";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPageContent() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false)

  const [state, formAction, pending] = useActionState(
    loginAction,
    { success: false }
  )
  useEffect(() => {
    if (state.success) {
      router.replace('/dashboard/general')
    } else if (state.message) {
      toast.error(state.message)
    }
  }, [state, router])

  return (
    <div className="px-6 py-6 lg:flex lg:items-stretch h-full">
      <div className="w-full flex flex-col items-center justify-center lg:w-1/2">
        <div className="flex items-center gap-2">
          <Image alt="Iris logo" src={'/assets/iris-dark.png'} width={128} height={128} className="h-auto w-24" />
        </div>
        <form action={formAction} className="lg:w-3/5  w-full">
          <div className="flex flex-col gap-4 w-full py-12">
            <div className="space-y-2">
              <Lock className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
              <p className="text-primary font-bold text-xs">ACESSO À PLATAFORMA</p>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold lg:text-4xl">Entre na sua conta</h1>
              <p className="text-xs text-muted-foreground lg:text-sm lg:font-semibold">Acesse a área de gestão da sua clínica.</p>
            </div>
            <div>
              <div className="space-y-4">
                <div>
                  <Field>
                    <FieldLabel htmlFor="email" className="text-xs font-bold lg:text-sm">Email</FieldLabel>
                    <InputGroup >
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
              </div>
            </div>
            <div className="flex justify-end py-2">
              <Link className="text-primary font-bold text-sm" href={'/forgot-password'}>Esqueci minha senha</Link>
            </div>
            <div className="h-full">
              {pending ?
                <div className="w-full h-full flex items-center justify-center pt-4">
                  <div className="spinner !w-5 !h-5"></div>
                </div> :
                <Button type="submit" className={'py-5 w-full cursor-pointer'} disabled={pending}>
                  <span>Entrar</span>
                  <ArrowRight />
                </Button>
              }
            </div>
            <div className="py-2">
              <p className="text-xs text-center">Ainda não tem conta? <Link href={'/register'} className="text-primary font-bold ">Criar conta</Link></p>
            </div>
          </div>
        </form>
      </div>
      <div className="w-1/2 hidden lg:flex justify-center flex-1  ">
        <Image alt="Home admin preview" src={'/assets/auth-details.jpeg'} className="h-auto w-auto rounded-4xl" width={680} height={680} />
      </div>
    </div>
  );
}
