const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function fetchCurrentWeather(city, unit = "metric") {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${unit}`
  );

  if (!res.ok) {
    throw new Error(`Error: ${res.status}. Failed to fetch weather data`);
  }

  return res.json();
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) throw new Error("Failed to fetch forecast");
  return res.json();
}