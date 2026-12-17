import { Check } from "lucide-react";
import Image from "next/image";
import { extractClinicPayload } from "../actions/get-saved-clinic-action";
import ReviewRegistrationPageForm from "./components/ReviewRegistrationPageForm";
import { Suspense } from "react";
import { redirect } from "next/navigation";
async function ClinicReview() {
  const result = await extractClinicPayload()
  if (!result.data) redirect('/register-clinic')

  return <ReviewRegistrationPageForm result={result} />
}
export default async function ReviewRegistrationPageContent() {
  return (
    <div className="px-6 py-6 lg:flex lg:items-stretch h-full">
      <div className="w-full flex flex-col items-center justify-center lg:w-1/2">
        <div className="flex items-center gap-2">
          <Image alt="Iris logo" src={'/assets/iris-dark.png'} width={128} height={128} className="h-auto w-24" />
        </div>
        <div className="flex flex-col gap-2 w-full py-12 lg:w-3/5">
          <div className="space-y-2">
            <Check className="size-4 box-content p-2 bg-primary/20 text-primary rounded-md" />
            <p className="text-primary font-bold text-xs">ETAPA 2/2</p>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold lg:text-4xl">Revise os Dados</h1>
            <p className="text-xs text-muted-foreground lg:text-sm lg:font-semibold">Confira as informações da clínica antes de concluir.</p>
          </div>
          <Suspense fallback={<div className="spinner !w-5 !h-5" />}>
            <ClinicReview />
          </Suspense>
        </div>
      </div>
      <div className="w-1/2 hidden lg:flex justify-center flex-1">
        <Image alt="Home admin preview" src={'/assets/creating-clinic-details.jpeg'} className="h-auto w-auto" width={680} height={680} />
      </div>
    </div>
  );
}
