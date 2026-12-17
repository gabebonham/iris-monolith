import PatientBottomMenuComponent from "@/src/modules/patient/components/PatientBottomMenuComponent";
import ProfessionalHeaderComponent from "@/src/modules/professional/components/ProfessionalHeaderComponent";
export const instant = false;

export default function ProfessionalLayout({ children }: LayoutProps<"/patient">) {
  return (
    <div>
      <ProfessionalHeaderComponent />
      <div>
        {children}
      </div>
    </div>
  );
}
