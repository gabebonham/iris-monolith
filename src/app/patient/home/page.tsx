import { getCurrentUser } from "@/lib/get-current-user";
import { getUser } from "@/src/modules/dashboard/services/user-service";
import PatientHomePageContent from "@/src/modules/patient/home/PatientHomePageContent";

export default async function PatientHomePage() {
  const currentUser = await getCurrentUser()
  const user = await getUser(currentUser?.id!)
  return (
    <div className="h-full">
      <PatientHomePageContent user={user}/>
    </div>
  );
}
