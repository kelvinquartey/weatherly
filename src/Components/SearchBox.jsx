import { useEffect, useState, useRef  } from "react";
import '../css/SearchBox.css'

const SearchBox = ({onCitySelect, variant = "center" }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const inputRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`,
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Failed to fetch city suggestions");

        const data = await res.json();
        setSuggestions(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [query, API_KEY]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;

    const cityName = query.split(",")[0].trim();
    onCitySelect({ name: cityName });

    setSuggestions([]);
    setQuery("")
    inputRef.current?.blur();
  }

  const suggestionsList = suggestions.map((city, index) => {
    return(
      <li
        key={`${city.name}-${city.state || "na"}-${city.country}-${city.lat}-${city.lon}-${index}`}
        onClick={() => {
          setQuery("");
          setSuggestions([]);
          onCitySelect?.(city);
          inputRef.current?.blur();
        }}

        onMouseDown={() => {
          inputRef.current?.blur();
          onCitySelect?.(city);
          setQuery("");
          setSuggestions([]);
        }}
      >
        {city.name}
        {city.state && `, ${city.state}`} — {city.country}
      </li>       
    )
    
  });
    
  

  return (
    <form onSubmit={handleSubmit} className={`search-box search-box--${variant}`}>
      <input
        ref={inputRef} 
        aria-label="Search City" 
        type="text" 
        autoComplete="off"
        placeholder="Enter City Name"
        value={query}
        name="city"
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="suggestions-list">
        {suggestions.length > 0 && suggestionsList}
      </ul>

      <button type="submit" className='search-button'>
        <span className="material-symbols-outlined">
            search
        </span>
      </button>
    </form>
)
}

export default SearchBox