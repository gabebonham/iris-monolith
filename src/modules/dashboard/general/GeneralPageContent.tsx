import AttentionNowComponent from "./components/AttentionNowComponent";
import ScheduleCoverageComponent from "./components/ScheduleCoverageComponent";
import GeneralPresentationComponent from "./components/GeneralPresentationComponent";
import ShiftMonitorComponent from "./components/ShiftMonitorComponent";

export default function GeneralPageContent() {
    return (
        <div className="py-8 px-5 lg:px-8 space-y-6 w-screen lg:w-full">
            <div>
                <GeneralPresentationComponent />
            </div>
            <div className="block flex flex-col lg:flex-row lg:item-center gap-4">
                <div className="lg:w-2/3">
                    <AttentionNowComponent />
                </div>
                <div className="lg:w-1/3">
                    <ScheduleCoverageComponent />
                </div>
            </div>
            <div className="w-full">
                <ShiftMonitorComponent />
            </div>
        </div>
    )
}