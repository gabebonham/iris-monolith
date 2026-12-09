import HomeHeaderComponent from "@/src/modules/home/components/HomeHeader";
import HomePageContentComponent from "@/src/modules/home/HomePageContent";

export default function HomePage() {
  return (
    <div className="h-full">
      <HomeHeaderComponent />
      <HomePageContentComponent />
    </div>
  );
}
