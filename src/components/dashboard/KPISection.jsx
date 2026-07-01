import KPICard from "./KPICard";
import { useWeather } from "../../context/WeatherContext";

export default function KPISection() {
  const { weatherData } = useWeather();

  if (!weatherData.length) {
    return (
      <div className="grid grid-cols-4 gap-4">
        <KPICard title="Loading..." location="-" value="-" />
      </div>
    );
  }

  // Highest Temperature
  const hottestCity = weatherData.reduce((prev, curr) =>
    curr.temp > prev.temp ? curr : prev
  );

  // Highest Humidity (temporary rainfall indicator)
  const wettestCity = weatherData.reduce((prev, curr) =>
    curr.humidity > prev.humidity ? curr : prev
  );

  // Vulnerability Score
  const riskCities = weatherData.filter(
    city => city.temp > 38 || city.humidity > 85
  );

  const vulnerability =
    riskCities.length > 8
      ? "CRIT"
      : riskCities.length > 4
      ? "HIGH"
      : "MOD";

  // National Health Score
  const avgTemp =
    weatherData.reduce((sum, city) => sum + city.temp, 0) /
    weatherData.length;

  const healthScore = Math.max(
    0,
    Math.round(100 - Math.abs(avgTemp - 28) * 3)
  );

  return (
    <div className="grid grid-cols-4 gap-4">
      <KPICard
        title="Peak Heat Alert"
        location={hottestCity.city}
        value={`${Math.round(hottestCity.temp)}°C`}
      />

      <KPICard
        title="High Humidity Zone"
        location={wettestCity.city}
        value={`${wettestCity.humidity}%`}
      />

      <KPICard
        title="Vulnerability Index"
        location={`${riskCities.length} Cities`}
        value={vulnerability}
      />

      <KPICard
        title="Climate Health Score"
        location="India"
        value={`${healthScore}/100`}
      />
    </div>
  );
}