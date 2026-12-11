import PaymentSearchComponent from "./components/PaymentSearchComponent";
import PaymentsPresentationComponent from "./components/PaymentsPresentationComponent";

export default function PaymentsPageContent({ clinicName, city }: { clinicName: string, city: string }) {
    return (
        <div className="lg:px-8 px-5 space-y-6 w-screen md:w-auto">
            <div>
                <PaymentsPresentationComponent city={city} clinicName={clinicName} />
            </div>
            <div>
                <PaymentSearchComponent />
            </div>
        </div>
    )
}