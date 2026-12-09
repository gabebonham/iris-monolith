'use client'
import { Button } from "@/components/ui/button";
import ClinicCharacteristicsCardComponent from "@/src/modules/home/components/ClinicCharacteristicsCard";
import { ArrowRight, Blocks, Calendar, Clock, Users } from "lucide-react";
import Image from "next/image";

export default function HomePageContentComponent() {
  return (
    <div className="pt-14 flex flex-col h-full">
      <div className="lg:flex lg:items-stretch lg:px-12">
        <div className="h-full flex flex-col lg:w-1/2 ">
          <div className="px-6  text-center lg:text-start h-full flex flex-col gap-6 lg:items-start items-center py-12 lg:py-24">
            <div className="flex flex-col gap-2 lg:gap-8 items-center lg:items-start">
              <div className="bg-primary/10 text-xs text-primary rounded-full text-nowrap px-3 w-min font-semibold py-1 flex items-center gap-1">
                <Blocks className="size-4" />
                <span className="pt-1">GESTÃO DE CUIDADO DOMICILIAR</span>
              </div>
              <div className="text-4xl font-extrabold lg:text-6xl">
                <h1 className="">Sua Clínica.</h1>
                <h1 className="text-primary">Tudo em dia.</h1>
              </div>
            </div>
            <p className="text-center text-sm lg:w-4/5 lg:text-start lg:text-lg">Organize escalas, acompanhe plantões e conecte sua equipe de cuidado domiciliar em um só lugar.</p>
            <Button className='w-full lg:w-min h-10 text-lg lg:text-base lg:px-6'>
              <span>Entrar</span>
              <ArrowRight />
            </Button>
          </div>
        </div>
        <div className="w-1/2 hidden lg:flex justify-center flex-1 py-6 ">
          <Image alt="Home admin preview" src={'/assets/home-admin-preview.png'} className="h-auto w-auto" width={680} height={680} />
        </div>
      </div>
      <div className="px-6 bg-white pb-10 pt-8 lg:px-12 flex-1">
        <h3 className="text-lg font-bold pb-4">O essencial para a rotina da clínica.</h3>
        <div className="flex flex-col lg:flex-row gap-4 ">
          <ClinicCharacteristicsCardComponent title="Escalas organizadas" description="Planeje a cobertura dos atendimentos." icon={Calendar} />
          <ClinicCharacteristicsCardComponent title="Plantões acompanhados" description="Veja quem está em atendimento." icon={Clock} />
          <ClinicCharacteristicsCardComponent title="Equipe conectada" description="Reúna os profissionais da sua clínica." icon={Users} />
        </div>
      </div>
    </div>
  );
}
