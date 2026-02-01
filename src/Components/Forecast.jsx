import '../css/Forecast.css'
import { getWeatherImage } from "../utils/getWeatherImage";
import { formatTemp } from "../utils/units";
import AnimatedValue from './AnimatedValue';

const Forecast = ({ forecast, unit }) => {

  if (!forecast || forecast.length === 0) {
    return null;
  }

  return (
    <div className="forecast">       
      {forecast.map((day) => {
        const date = new Date(day.dt * 1000);
        const weekday = date.toLocaleDateString("en-US", {
          weekday: "short",
          day: '2-digit',
          month: 'short'
        });

        const mobileWeekday = date.toLocaleDateString("en-US", {
          day: '2-digit',
          month: 'short'
        });

        return (
        <div key={day.dt} className="forecast-day">
          <p className="day">{weekday}</p>
          <p className="mobile-day">{mobileWeekday}</p>

          <img
          src={getWeatherImage(day.weather[0].id)}
          alt={day.weather[0].description}
          />

          <p className="temp">
          <AnimatedValue value={formatTemp(day.main.temp, unit)} />
          </p>
        </div>
        );
    })}
    </div>
  );
};

export default Forecast;
