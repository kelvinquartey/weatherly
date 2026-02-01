import "../css/HourlyForecast.css";
import { getWeatherImage } from "../utils/getWeatherImage";
import { formatTemp } from "../utils/units";
import AnimatedValue from "./AnimatedValue";

const HourlyForecast = ({ hourly, unit }) => {
  return (
    <section className="hourly-forecast">
      <h3>Hourly Forecast</h3>

      <div className="hourly-list">
        {hourly.map((item, index) => {
          const time = new Date(item.dt * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div className="hourly-card" key={index}>
              <p className="hour">{time}</p>
              <img
                src={getWeatherImage(item.weather[0].id)}
                alt={item.weather[0].description}
              />
              <p className="temp">
                <AnimatedValue value={formatTemp(item.main.temp, unit)} />
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HourlyForecast;
