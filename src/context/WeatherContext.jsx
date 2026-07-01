import { createContext, useContext, useEffect, useState } from "react";

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState([]);

  const cities = [
    "Ranipet",
    "Vellore",
    "Chennai",
    "Mumbai",
    "Delhi",
    "Kolkata",
    "Bengaluru",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Bhopal",
    "Patna",
    "Bhubaneswar",
    "Visakhapatnam",
    "Kochi",
    "Thiruvananthapuram",
    "Coimbatore",
    "Madurai",
    "Guwahati",
    "Shillong",
    "Srinagar",
    "Leh",
    "Chandigarh",
    "Nagpur",
    "Ranchi",
    "Surat",
    "Indore",
    "Mysuru",
    "Port Blair"
  ];

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    const API_KEY = 'f6bb77877f7b42868aa44715262905';

    const results = await Promise.all(
      cities.map(async (city) => {
        const response = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
        );

        const data = await response.json();

        return {
          city: data.location.name,
          lat: data.location.lat,
          lon: data.location.lon,
          temp: data.current.temp_c,
          humidity: data.current.humidity,
          precip_mm: data.current.precip_mm,
          wind: data.current.wind_kph,
          condition: data.current.condition.text,
          icon: data.current.condition.icon,
        };
      })
    );

    setWeatherData(results);
  };

  return (
    <WeatherContext.Provider
      value={{
        weatherData,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);