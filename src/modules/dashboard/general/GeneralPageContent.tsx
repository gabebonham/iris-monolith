import AttentionNowComponent from "./components/AttentionNowComponent";
import ScheduleCoverageComponent from "./components/ScheduleCoverageComponent";
import GeneralPresentationComponent from "./components/GeneralPresentationComponent";
import ShiftMonitorComponent from "./components/ShiftMonitorComponent";

export default function GeneralPageContent() {
    return (
        <div className="py-8 px-5 space-y-6 w-screen">
            <div>
                <GeneralPresentationComponent />
            </div>
            <div>
                <AttentionNowComponent />
            </div>
            <div>
                <ScheduleCoverageComponent />
            </div>
            <div className="w-full">
                <ShiftMonitorComponent/>
            </div>
        </div>
    )
}