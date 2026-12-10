import PatientAgendaPresentation from "./components/PatientAgendaPresentation";
import PatientAgendaMenuComponent from "./components/PatientAgendaMenuComponent";

export default function PatientAgendaPageContent() {
    return (
        <div className="py-20 px-5 space-y-6 w-screen">
            <div>
                <PatientAgendaPresentation />
            </div>
            <div>
                <PatientAgendaMenuComponent />
            </div>
        </div>
    )
}