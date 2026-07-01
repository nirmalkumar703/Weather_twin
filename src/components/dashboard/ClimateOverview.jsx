import GlassCard from "../common/GlassCard";

export default function ClimateOverview() {
  return (
    <GlassCard title="Climate Overview">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm md:text-base">
            Avg Temp
          </span>
          <span className="font-semibold text-sm md:text-lg">
            24.5°C
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm md:text-base">
            Rainfall
          </span>
          <span className="font-semibold text-sm md:text-lg">
            1240 mm
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm md:text-base">
            Flood Risk
          </span>
          <span className="font-semibold text-yellow-400 text-sm md:text-lg">
            Moderate
          </span>
        </div>
      </div>
    </GlassCard>
  );
}