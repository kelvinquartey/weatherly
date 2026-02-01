import { useEffect, useState } from "react";
import { fetchForecast } from "../services/weatherApi";
import { processForecast } from "../utils/processForecast";

const useForecast = (city) => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) {
      setForecast(null);
      setError(null);
      return;
    }
    let isMounted = true;

    async function loadForecast() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchForecast(city);
        // console.log(data)
        if (!isMounted) return;

        const daily = processForecast(data.list);
        setForecast(daily);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadForecast();

    return () => {
      isMounted = false;
    };
  }, [city]);

  return { forecast, loading, error };
};

export default useForecast;
