import PatientBottomMenuComponent from "@/src/modules/patient/components/PatientBottomMenuComponent";
import PatientHeaderComponent from "@/src/modules/patient/components/PatientHeaderComponent"
export const instant = false;

export default function PatientLayout({ children }: LayoutProps<"/patient">) {
  return (
    <div>
      <PatientHeaderComponent />
      <div>
        {children}
      </div>
      <PatientBottomMenuComponent />
    </div>
  );
}
