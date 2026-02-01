import { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../services/weatherApi";

const useWeather = (city) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) {
      setWeather(null);
      setError(null);
      return;
    }
    let isMounted = true;

    async function loadWeather() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchCurrentWeather(city);
        // console.log(data)

        if (isMounted) {
          setWeather(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      isMounted = false;
    };
  }, [city]);

  return { weather, loading, error };
};

export default useWeather;
