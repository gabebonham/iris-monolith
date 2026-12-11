import PatientsPageSearch from "./components/PatientsPageSearch";
import PatientsPresentationComponent from "./components/PatientsPresentationComponent";

export default function PatientsPageContent({ clinicName, city }: { clinicName: string, city: string }){
    return (
        <div className="lg:px-8 px-5 space-y-6 w-screen md:w-auto">
            <div>
                <PatientsPresentationComponent city={city} clinicName={clinicName}/>
            </div>
            <div>
                <PatientsPageSearch/>
            </div>
        </div>
    )
}