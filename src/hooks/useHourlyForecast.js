import { useEffect, useState } from "react";
import { fetchForecast } from "../services/weatherApi";

const useHourlyForecast = (city) => {
  const [hourly, setHourly] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) {
      setHourly(null);
      setError(null);
      return;
    }
    async function loadHourly() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchForecast(city);

        const next24Hours = data.list.slice(0, 6);

        setHourly(next24Hours);
      } catch (err) {
        setError("Error loading hourly forecast");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadHourly();
  }, [city]);

  return { hourly, loading, error };
};

export default useHourlyForecast;
