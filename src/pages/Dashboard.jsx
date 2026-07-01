import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import KPISection from "../components/dashboard/KPISection";
import ClimateOverview from "../components/dashboard/ClimateOverview";
import ForecastCard from "../components/dashboard/ForecastCard";
import AIInsights from "../components/dashboard/AIInsights";
import FooterInfo from "../components/dashboard/FooterInfo";
import IndiaMap from "../components/visualization/IndiaMap";
import { Routes, Route } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <Header />

      <Sidebar />

      <main className="ml-64 pt-16 flex h-screen">
        <section className="flex-1 relative bg-slate-900">

        <IndiaMap />

          <div className="absolute bottom-6 left-6 right-6">
            <KPISection />
          </div>
        </section>

        <aside className="w-80 bg-slate-950 border-l border-white/10 p-6 overflow-y-auto">
          <ClimateOverview />
          <ForecastCard />
          <AIInsights />
          <FooterInfo />
        </aside>
      </main>
    </div>
  );
}