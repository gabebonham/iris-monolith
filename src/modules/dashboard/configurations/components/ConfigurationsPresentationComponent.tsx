"use client"

export default function ConfigurationsPresentationComponent({ clinicName, city }: { clinicName: string, city: string }) {
    const uppercaseClinicName = clinicName.toUpperCase()
    const uppercaseCity = city.toUpperCase()
    return (
        <div className="space-y-4">
            <h4 className="text-primary text-xs font-bold">{uppercaseClinicName} · {uppercaseCity}</h4>
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold">Profissionais</h1>
                <p className="text-sm text-muted-foreground">Sua equipe de cuidado, disponibilidade e documentação.</p>
            </div>
        </div>
    )
}
