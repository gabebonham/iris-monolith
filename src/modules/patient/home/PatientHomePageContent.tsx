import { User } from "@/src/models/user";
import PatientHomePresentation from "./components/PatientHomePresentation";
import NextAppointmentCard from "./components/NextAppointmentCard";
import MissingSignaturesCard from "./components/MissingSignaturesCard";
import WhosComingComponent from "./components/WhosComingComponent";
import { Suspense } from "react";

export default function PatientHomePageContent({ user }: { user: User }) {
    return (
        <div className="py-20 px-5 space-y-6 w-screen">
            <div>
                <PatientHomePresentation user={user} />
            </div>
            <div>
                <NextAppointmentCard />
            </div>
            <div>
                <MissingSignaturesCard />
            </div>
            <div>
                <Suspense fallback={<div className="spinner"></div>}>
                    <WhosComingComponent />
                </Suspense>
            </div>
        </div>
    )
}