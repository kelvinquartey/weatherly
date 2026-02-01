import '../css/MobileWeather.css'
import Forecast from "./Forecast";
import { getCurrentDate } from '../utils/getCurrentDate';
import { getWeatherImage } from "../utils/getWeatherImage";
import AnimatedValue from './AnimatedValue';
import { formatTemp, formatWindSpeed } from '../utils/units';


const MobileWeather = ({ weather, forecast, unit }) => {
  return (
    <div className="mobile-weather">
        <section className="city-date-container">
          <div className="mobile-city-location">
            <span className="material-symbols-outlined">
              location_on
            </span>
            <h3 className="mobile-city">{weather.name}</h3>
          </div>
          <p className="mobile-date">{getCurrentDate()}</p>
        </section>

        <section className="mobile-weather-summary">
          <img
            src={getWeatherImage(weather.weather[0].id)}
            alt={weather.weather[0].description}
            className="mobile-icon"
          />
          <div className="mobile-weather-info">
            <h1 className="mobile-temp">
            <AnimatedValue value={formatTemp(weather.main.temp, unit)} />
            </h1>
            <p className="mobile-desc">
            {weather.weather[0].description}
            </p>
          </div>
        </section>

        <section className="mobile-weather-conditions">
          <div className="mobile-condition-item">
            <span className="material-symbols-outlined">
              water_drop
            </span>
            <div className="mobile-condition-info">
              <p className="regular-txt">Humidity</p>
              <p className="humidity-value-txt">55%</p>
            </div>
          </div>

          <div className="mobile-condition-item">
            <span className="material-symbols-outlined">
              air
            </span>
            <div className="mobile-condition-info">
              <p className="regular-txt">Wind Speed</p>
              <p className="wind-value-txt">
                <AnimatedValue value={formatWindSpeed(weather.wind.speed, unit)} />
              </p>
            </div>
          </div>          
        </section>

        <div className="mobile-forecast-wrapper">
          {forecast && forecast.length > 0 && (
          <Forecast forecast={forecast} unit={unit} />
          )}
        </div>
    </div>
  );
};

export default MobileWeather;
