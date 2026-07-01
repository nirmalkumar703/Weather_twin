import "maplibre-gl/dist/maplibre-gl.css";
import Map from "react-map-gl/maplibre";
import { NavigationControl, Marker } from "react-map-gl/maplibre";
import { useWeather } from "../../context/WeatherContext";
import { useParams } from "react-router-dom";

export default function IndiaMap() {
  const { weatherData } = useWeather();
  const { layer } = useParams();


  const getValue = (city) => {
    switch (layer) {
      case "temp_c":
        return `${city.temp}°C`;

      case "precip_mm":
        return `${city.precip_mm} mm`;

      case "wind_kph":
        return `${city.wind} km/h`;

      default:
        return `${city.temp}°C`;
    }
  };

  return (
    <div className="w-full h-full">
      <Map
        initialViewState={{
          longitude: 78.9629,
          latitude: 22.5937,
          zoom: 4.5,
        }}
        dragPan={true}
        scrollZoom={true}
        doubleClickZoom={true}
        touchZoomRotate={true}
        style={{ width: "100%", height: "100%" }}
        mapStyle="https://tiles.stadiamaps.com/styles/alidade_satellite.json"
      >
        <NavigationControl position="top-right" />

        {weatherData.map((city) => (
          <Marker
            key={city.city}
            longitude={city.lon}
            latitude={city.lat}
          >
            <div className="bg-slate-950/90 backdrop-blur-md text-white px-3 py-2 rounded-xl border border-cyan-400 shadow-lg min-w-[110px]">
              <div className="flex items-center gap-2">
                <img
                  src={`https:${city.icon}`}
                  alt={city.condition}
                  className="w-8 h-8"
                />

                <div>
                  <div className="font-semibold text-cyan-400">
                    {city.city}
                  </div>

                  <div className="text-sm">
                    {getValue(city)}
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-gray-300 mt-1">
                {city.condition}
              </div>
            </div>
          </Marker>
        ))}
      </Map>
    </div>
  );
}