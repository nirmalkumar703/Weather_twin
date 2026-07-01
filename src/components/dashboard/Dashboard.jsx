import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import GlobeViewer from "../components/visualization/GlobeViewer";
import KPISection from "../components/dashboard/KPISection";
import ClimateOverview from "../components/dashboard/ClimateOverview";
import ForecastCard from "../components/dashboard/ForecastCard";
import AIInsights from "../components/dashboard/AIInsights";
import FooterInfo from "../components/dashboard/FooterInfo";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <Sidebar />

      <main className="ml-64 pt-20 flex h-screen">
        <div className="flex-1 relative">
          <GlobeViewer />
          <KPISection />
        </div>

        <aside className="w-80 p-6 border-l border-white/10">
          <ClimateOverview />
          <ForecastCard />
          <AIInsights />
          <FooterInfo />
        </aside>
      </main>
    </div>
  );
}