'use client'
import { Separator } from "@/components/ui/separator";
import { Check, Home } from "lucide-react";
import Link from "next/link";

export default function ReviewRegistrationPageContent() {
  const clinicName = 'Clínica doida'
  const email = 'doideixon@gmail.com'
  const city = 'Porto Alegre'
  const uf = 'Rio Grande do Sul'
  return (
    <div className="w-full flex flex-col items-center justify-center px-6 py-6 ">
      <div className="flex items-center gap-2">
        <Home className="size-5 p-2 box-content text-primary rounded-lg bg-primary/20 " />
        <h1 className="text-lg font-semibold">Iris</h1>
      </div>
      <div className="flex flex-col gap-2 w-full py-12">
        <div className="space-y-2">
          <Check className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
          <p className="text-primary font-bold text-xs">ETAPA 2/2</p>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold">Revise os Dados</h1>
          <p className="text-xs text-muted-foreground">Confira as informações da clínica antes de concluir.</p>
        </div>
        <form action="">
          <div className="bg-primary-soft/40 rounded-lg border-primary/40 border py-3 px-4">
            <p className="text-xs font-semibold text-primary">Nome da Clínica</p>
            <p className="text-sm font-bold text-foreground">{clinicName}</p>
            <Separator className='bg-primary/40 my-2' />
            <p className="text-xs font-semibold text-primary">Email da Clínica</p>
            <p className="text-sm font-bold text-foreground">{email}</p>
            <Separator className='bg-primary/40 my-2' />
            <p className="text-xs font-semibold text-primary">Localização</p>
            <p className="text-sm font-bold text-foreground">{city}, {uf}</p>
          </div>
        </form>
        <div className="py-2 space-y-2">
          <div className="">
            <Link href={'/dashboard'} className={'text-sm py-3 w-full flex items-center gap-2 bg-primary text-white justify-center rounded-lg'}>
              <span>Criar clínica</span>
            </Link>
          </div>
          <div className="">
            <Link href={'/register-clinic'} className={'text-sm py-3 w-full flex items-center gap-2 bg-transparent border border-primary text-primary justify-center rounded-lg'}>
              <span>Editar</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
