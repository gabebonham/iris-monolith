'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ArrowLeft, ArrowRight, Home, Lock, Mail } from "lucide-react";
import Link from "next/link";

export default function ValidateCodeSection({ setSection }: { setSection: (value: string) => void }) {
  return (

    <div className="flex flex-col gap-4 w-full py-12">
      <div className="space-y-2">
        <Mail className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
        <p className="text-primary font-bold text-xs">RECUPERAÇÃO DE SENHA</p>
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl lg:text-4xl font-extrabold">Confira seu email</h1>
        <p className="text-xs text-muted-foreground lg:text-sm lg:text-semibold">Se houver uma conta vinculada ao e-mail informado, você receberá um link para redefinir a senha.</p>
      </div>
      <form action="">
        <div className="space-y-4">
          <div>
            <Field>
              <FieldLabel htmlFor="code" className="text-xs font-bold lg:text-sm">Código</FieldLabel>
              <InputGroup>
                <InputGroupInput id="code" name="code" className="text-sm" />
              </InputGroup>
            </Field>
          </div>
        </div>
      </form>
      <div className="py-2">
        <Button onClick={() => setSection('update-password')} className={'py-5 w-full cursor-pointer'}>
          <span>Validar</span>
        </Button>
      </div>
      <div className="flex justify-start">
        <Link className="flex items-center gap-2 text-primary font-bold text-xs" href={'/login'}><ArrowLeft className="size-4" /> Voltar ao Login</Link>
      </div>
    </div>
  );
}
