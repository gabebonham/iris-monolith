import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import CreateProfessionalModal from "./CreateProfessionalModal"
import { getProfessionalTypes } from "../services/professional-types-service"

export default async function ProfessionalsPresentationComponent({ clinicName, city }: { clinicName: string, city: string}) {
    const uppercaseClinicName = clinicName.toUpperCase()
    const uppercaseCity = city.toUpperCase()
    const types = await getProfessionalTypes()

    return (
        <div className="space-y-4">
            <h4 className="text-primary text-xs font-bold">{uppercaseClinicName} · {uppercaseCity}</h4>
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold">Profissionais</h1>
                <p className="text-sm text-muted-foreground">Sua equipe de cuidado, disponibilidade e documentação.</p>
            </div>
            <div className="flex items-center gap-2">
                <CreateProfessionalModal
                 types={types}
                 btn={
                    <Button className='cursor-pointer'>
                        <Plus />
                        <span>Novo Profissional</span>
                    </Button>
                } />
            </div>
        </div>
    )
}
