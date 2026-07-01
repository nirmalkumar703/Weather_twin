// export default function ForecastCard() {
//     const forecastData = [
//       { day: "23 Nov", temp: "22°C", height: 120 },
//       { day: "24 Nov", temp: "24°C", height: 160 },
//       { day: "25 Nov", temp: "28°C", height: 200 },
//       { day: "26 Nov", temp: "23°C", height: 145 },
//       { day: "27 Nov", temp: "21°C", height: 110 },
//       { day: "28 Nov", temp: "22°C", height: 135 },
//       { day: "29 Nov", temp: "26°C", height: 175 },
//     ];
  
//     return (
//       <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 overflow-hidden mb-7">
//         <h3 className="text-cyan-400 text-2xl font-bold mb-2">
//           7 Day Outlook
//         </h3>
  
//         <div className="flex justify-between items-end h-[280px] gap-1">
//           {forecastData.map((item) => (
//             <div
//               key={item.day}
//               className="flex flex-col items-center justify-end flex-1 h-full"
//             >
//               <span className="text-cyan-300 text-xs mb-2">
//                 {item.temp}
//               </span>
  
//               <div
//                 className="
//                   w-full
//                   max-w-[20px]
//                   bg-cyan-500/30
//                   rounded-t-xl
//                   hover:bg-cyan-400/50
//                   transition-all
//                 "
//                 style={{
//                   height: `${item.height}px`,
//                 }}
//               />
  
//               <span className="text-slate-400 text-xs mt-3 text-center">
//                 {item.day}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }



import { useEffect, useState } from "react";
import GlassCard from "../common/GlassCard";
import { useParams } from "react-router-dom";

const API_KEY = "f6bb77877f7b42868aa44715262905";

export default function ForecastCard() {
  const { layer } = useParams();

  const [forecastData, setForecastData] = useState([]);

  useEffect(() => {
    const fetchForecast = async () => {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=Chennai&days=7&aqi=no&alerts=no`
      );

      const data = await res.json();

      setForecastData(data.forecast.forecastday);
    };

    fetchForecast();

    
  }, []);

  const getValue = (day) => {
    switch (layer) {
      case "temp_c":
        return day.day.avgtemp_c;

      case "precip_mm":
        return day.day.totalprecip_mm;

      case "wind_kph":
        return day.day.maxwind_kph;

      default:
        return day.day.avgtemp_c;
    }
  };

  const getUnit = () => {
    switch (layer) {
      case "temp_c":
        return "°C";

      case "precip_mm":
        return " mm";

      case "wind_kph":
        return " km/h";

      default:
        return "°C";
    }
  };

  if (!forecastData.length) {
    return (
      <GlassCard title="7 Day Outlook">
        Loading...
      </GlassCard>
    );
  }

  const maxValue = Math.max(
    ...forecastData.map((day) => getValue(day)),
    1
  );

  return (
    <GlassCard title="7 Day Outlook">
      <div className="flex items-end justify-between h-[320px] gap-1">
        {forecastData.map((day) => {
          const value = getValue(day);
          const height = (value / maxValue) * 220;

          return (
            <div
              key={day.date}
              className="flex flex-col items-center flex-1"
            >
              <div className="text-cyan-300 text-xs mb-2">
                {value}
                {getUnit()}
              </div>

              <div
                className="w-5 rounded-t-full bg-cyan-500/40"
                style={{
                  height: `${height}px`,
                  minHeight: "20px",
                }}
              />

              <div className="text-slate-400 text-sm mt-3">
                {new Date(day.date).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "short",
                  }
                )}
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}