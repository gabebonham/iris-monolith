import { Suspense } from "react";
import ProfessionalsPageSearch from "./components/ProfessionalsPageSearch";
import ProfessionalsPresentationComponent from "./components/ProfessionalsPresentationComponent";

export default function ProfessionalsPageContent({ clinicName, city }: { clinicName: string, city: string }) {
    return (
        <div className="px-5 lg:px-8 space-y-6 w-screen md:w-auto">
            <div>
                <Suspense fallback={<div className="spinner !w-5 !h-5" />} >
                    <ProfessionalsPresentationComponent city={city} clinicName={clinicName} />
                </Suspense>
            </div>
            <div>
                <Suspense fallback={<div className="spinner !w-5 !h-5" />} >
                    <ProfessionalsPageSearch />
                </Suspense>
            </div>
        </div>
    )
}