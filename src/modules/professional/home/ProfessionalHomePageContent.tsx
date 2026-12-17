import { User } from "@/src/models/user";
import ProfessionalHomePresentation from "./components/ProfessionalHomePresentation";
import PresentationCardComponent from "./components/PresentationCardComponent";
import NextShiftsComponent from "./components/NextShiftsComponent";

export default function ProfessionalHomePageContent({ user }: { user: User }) {
    return (
        <div className="py-20 px-4 space-y-6 w-screen">
            <div>
                <ProfessionalHomePresentation user={user} />
            </div>
            <div>
                <PresentationCardComponent/>
            </div>
            <div>
                <NextShiftsComponent/>
            </div>
        </div>
    )
}