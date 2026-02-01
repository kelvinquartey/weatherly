import './App.css'
import { useState, useEffect } from 'react'
import SearchBox from './Components/SearchBox'
import SideBar from './Components/SideBar'
import MainContent from './Components/MainContent'
import useWeather from './hooks/useWeather'
import useForecast from './hooks/useForecast'
import useHourlyForecast from './hooks/useHourlyForecast'
import { getWeatherBackground } from './utils/getWeatherBackground'
import NotFound from './Components/NotFound'
import useMediaQuery from './hooks/useMediaQuery'
import MobileWeather from './Components/MobileWeather'
import logo from './assets/logo.png'

 
function App() {

  const [selectedCity, setSelectedCity] = useState(null);
  

  const { weather, loading: weatherLoading, error: weatherError } = useWeather(selectedCity?.name);
  const { forecast, loading: forecastLoading, error: forecastError } = useForecast(selectedCity?.name);
  const { hourly, loading: hourlyLoading, error: hourlyError } = useHourlyForecast(selectedCity?.name);

  const isEverythingLoading = weatherLoading || forecastLoading || hourlyLoading;
  const hasError = weatherError || forecastError || hourlyError;

  const [showSpinner, setShowSpinner] = useState(false);

  const isMobile = useMediaQuery("(max-width: 767px)");

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("weather-unit") || "metric";
  });

  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);


  useEffect(() => {
    setShowSpinner(false);

    if (!isEverythingLoading) return;

    const timer = setTimeout(() => {
      setShowSpinner(true);
    }, 3000); 

    return () => clearTimeout(timer);
  }, [isEverythingLoading]);

  function handleCitySelect(city) {
    setSelectedCity(city);
  }

  const [bgImage, setBgImage] = useState("/bg/bg.jpg");

  useEffect(() => {
    if (weather?.weather?.[0]?.id) {
      setBgImage(getWeatherBackground(weather.weather[0].id));
    }
  }, [weather]);





  return (
    <div className={`app ${selectedCity ? "app--active" : ""}`}
      style={{
        "--bg-image": `url(${bgImage})`,
      }}    
    >

      <div className="unit-toggle-wrapper">
        <button
          className={`unit-btn ${unit === "metric" ? "active" : ""}`}
          onClick={() => setUnit("metric")}
        >
          °C
        </button>
        <button
          className={`unit-btn ${unit === "imperial" ? "active" : ""}`}
          onClick={() => setUnit("imperial")}
        >
          °F
        </button>
      </div>

      <div className="app-inner">
        {!selectedCity && (
          <div className="hero">
            <div className="logo">
              <img src={logo} alt="weatherly logo" />
              <h1 className="hero-title">Weatherly</h1>
            </div>
            <p className="hero-tagline">
              Real-time weather updates for cities around the world
            </p>
          </div>
        )}

        <SearchBox
          onCitySelect={handleCitySelect}
          variant={selectedCity ? "top" : "center"}
        />

        {selectedCity && hasError && <NotFound />}

        {selectedCity && isEverythingLoading && showSpinner && (
          <div className="loading-spinner">Loading weather data...</div>
        )}

        {selectedCity && !isEverythingLoading && weather && forecast && hourly && (
          isMobile ? (
            <MobileWeather
              weather={weather} 
              city={selectedCity}
              unit={unit}
              forecast={forecast}/>
          ) :
          <div className="layout" >
            <SideBar
              city={selectedCity}
              weather={weather}
              unit={unit}
            />
            <MainContent
              weather={weather}
              forecast={forecast}
              hourly={hourly}
              unit={unit}
            />
          </div>
        )}

      </div>
    </div>
  );


}

export default App
