import ProfessionalsPageSearch from "./components/ProfessionalsPageSearch";

export default function ProfessionalsPageContent({ clinicName, city }: { clinicName: string, city: string }){
    return (
        <div className="py-8 px-5 space-y-6 w-screen">
            <div>
                <ProfessionalsPageContent city={city} clinicName={clinicName}/>
            </div>
            <div>
                <ProfessionalsPageSearch/>
            </div>
        </div>
    )
}