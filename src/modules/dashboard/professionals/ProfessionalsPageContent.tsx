import ProfessionalsPageSearch from "./components/ProfessionalsPageSearch";
import ProfessionalsPresentationComponent from "./components/ProfessionalsPresentationComponent";

export default function ProfessionalsPageContent({ clinicName, city }: { clinicName: string, city: string }){
    return (
        <div className="py-8 px-5 space-y-6 w-screen">
            <div>
                <ProfessionalsPresentationComponent city={city} clinicName={clinicName}/>
            </div>
            <div>
                <ProfessionalsPageSearch/>
            </div>
        </div>
    )
}