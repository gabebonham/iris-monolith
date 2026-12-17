'use client'
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { completeRegistrationAction } from "../../actions/complete-registration";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ResultDto } from "@/src/dtos/result-dto";

interface Props {
  result: ResultDto<{
    defaultLateToleranceMinutes: number,
    documentNumber: string,
    name: string,
    city: string,
    email: string,
    uf: string,
  }>
}
export default function ReviewRegistrationPageForm({ result }: Props) {
  const router = useRouter();

  const [state, formAction, pending] = useActionState(
    completeRegistrationAction,
    { success: false }
  )

  useEffect(() => {
    if (
      !result.data?.name ||
      !result.data?.email ||
      !result.data?.city ||
      !result.data?.defaultLateToleranceMinutes ||
      !result.data?.documentNumber ||
      !result.data?.uf
    ) {
      toast('Clínica não salva.')
    }
    if (state.success) {
      router.replace('/dashboard')
    } else if (state.message) {
      toast(state.message)
    }
  }, [state.success, router])

  return (

    <form action={formAction} className="flex flex-col gap-2 w-full py-12 ">
      <div>
        <div className="bg-primary-soft/40 rounded-lg border-primary/40 border py-3 px-4">
          <p className="text-xs font-semibold text-primary">Nome da Clínica</p>
          <p className="text-sm font-bold text-foreground">{result.data?.name}</p>
          <Separator className='bg-primary/40 my-2' />
          <p className="text-xs font-semibold text-primary">Email da Clínica</p>
          <p className="text-sm font-bold text-foreground">{result.data?.email}</p>
          <Separator className='bg-primary/40 my-2' />
          <p className="text-xs font-semibold text-primary">CNPJ</p>
          <p className="text-sm font-bold text-foreground">{result.data?.documentNumber}</p>
          <Separator className='bg-primary/40 my-2' />
          <p className="text-xs font-semibold text-primary">Tolerância de ponto (min)</p>
          <p className="text-sm font-bold text-foreground">{result.data?.defaultLateToleranceMinutes}</p>
          <Separator className='bg-primary/40 my-2' />
          <p className="text-xs font-semibold text-primary">Localização</p>
          <p className="text-sm font-bold text-foreground">{result.data?.city}, {result.data?.uf}</p>
        </div>
      </div>
      <div className="py-2 space-y-2">
        <div className="">
          {pending ?
            <div className="w-full h-full flex items-center justify-center pt-4">
              <div className="spinner !w-5 !h-5"></div>
            </div> :
            <Button type="submit" className={'py-5 w-full cursor-pointer'} disabled={pending}>
              <span>Criar clínica</span>
            </Button>
          }
        </div>
      </div>
    </form>
  );
}
