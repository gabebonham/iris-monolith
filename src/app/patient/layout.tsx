import PatientBottomMenuComponent from "@/src/modules/patient/components/PatientBottomMenuComponent";
import PatientHeaderComponent from "@/src/modules/patient/components/PatientHeaderComponent"

export default function PatientLayout({ children }: LayoutProps<"/">) {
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
