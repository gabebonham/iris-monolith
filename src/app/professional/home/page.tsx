import { getCurrentUser } from "@/lib/get-current-user";
import { getUser } from "@/src/modules/dashboard/services/user-service";
import ProfessionalHomePageContent from "@/src/modules/professional/home/ProfessionalHomePageContent";

export default async function ProfessionalHomePage() {
  const currentUser = await getCurrentUser()
  const user = await getUser(currentUser?.id!)
  return (
    <div className="h-full">
      <ProfessionalHomePageContent user={user}/>
    </div>
  );
}
