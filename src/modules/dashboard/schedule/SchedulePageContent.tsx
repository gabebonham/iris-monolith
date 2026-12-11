import AgendaComponent from "./components/AgendaComponent";
import SchedulePagePresentation from "./components/SchedulePagePresentation";
const plantoes = [
  { id: "1", data: "2026-07-06", inicio: "09:00", fim: "15:00",
    paciente: "Helena Martins", profissional: null, status: "sem_cobertura" },
  { id: "2", data: "2026-07-06", inicio: "08:00", fim: "14:00",
    paciente: "José Nogueira", profissional: "Ana Beatriz Lima", status: "confirmado" },
]
export default function SchedulePageContent({ clinicName, city }: { clinicName: string, city: string }) {
    return (
        <div className="lg:px-8 px-5 space-y-6 w-screen lg:w-auto ">
            <SchedulePagePresentation city={city} clinicName={clinicName} />
            <AgendaComponent plantoes={plantoes} hoje="2026-07-07" />
        </div>
    )
}