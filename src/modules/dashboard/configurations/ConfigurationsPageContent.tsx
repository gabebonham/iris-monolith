import { Clinic } from "@/src/models/clinic";
import ConfigurationsPresentationComponent from "./components/ConfigurationsPresentationComponent";
import EditConfiguraitonsComponent from "./components/EditConfigurationsComponent";
import { User } from "@/src/models/user";

export default function ConfigurationsPageContent({ clinic, user }: { clinic: Clinic, user: User }) {
    return (
        <div className="lg:px-8 px-5 space-y-6 w-screen md:w-auto">
            <div>
                <ConfigurationsPresentationComponent city={clinic.city} clinicName={clinic.name} />
            </div>
            <div>
                <EditConfiguraitonsComponent user={user} clinic={clinic}/>
            </div>
        </div>
    )
}