import ProfessionalsPageSearch from "./components/ProfessionalsPageSearch";
import ProfessionalsPresentationComponent from "./components/ProfessionalsPresentationComponent";

export default function ProfessionalsPageContent({ clinicName, city }: { clinicName: string, city: string }){
    return (
        <div className="px-5 lg:px-8 space-y-6 w-screen md:w-auto">
            <div>
                <ProfessionalsPresentationComponent city={city} clinicName={clinicName}/>
            </div>
            <div>
                <ProfessionalsPageSearch/>
            </div>
        </div>
    )
}