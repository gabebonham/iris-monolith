import ShiftsPagePresentation from "./components/ShiftsPagePresentation";
import ShiftsPageSearch from "./components/ShiftsPageSearch";

export default function ShiftsPageContent({ clinicName, city }: { clinicName: string, city: string }) {
    return (
        <div className="py-8 px-5 space-y-6 w-screen">
            <ShiftsPagePresentation city={city} clinicName={clinicName} />
            <ShiftsPageSearch />
        </div>
    )
}