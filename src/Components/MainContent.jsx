import '../css/MainContent.css'
import Forecast from './Forecast';
import useForecast from '../hooks/useForecast';
import { getCurrentDate } from '../utils/getCurrentDate';
import HourlyForecast from './HourlyForecast';
import { useState, useEffect } from 'react';
import { formatPressure, formatVisibility, formatWindSpeed } from '../utils/units';
import AnimatedValue from './AnimatedValue';

const MainContent = ({ weather, forecast, hourly, unit }) => {

    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        if (weather) {
        setAnimate(true);
        const t = setTimeout(() => setAnimate(false), 300);
        return () => clearTimeout(t);
        }
    }, [weather?.name]);    

    if (!weather) return null;



    return (
        <main className={`main-content ${animate ? "fade" : ""}`}>
            <section >
                <div className="today">
                    <h3>Today's Highlights</h3>
                    <p>{getCurrentDate()}</p>
                </div>

                <div className="weather-conditions-container">
                    <div className="condition-item">
                        <span className="material-symbols-outlined">
                            water_drop
                        </span>
                        <div className="condition-info">
                            <p className="regular-txt">Humidity</p>
                            <p className="humidity-value-txt">{weather.main.humidity}%</p>
                        </div>
                    </div>

                    <div className="condition-item">
                        <span className="material-symbols-outlined">
                            air
                        </span>
                        <div className="condition-info">
                            <p className="regular-txt">Wind Speed</p>
                            <p className="wind-value-txt">
                                <AnimatedValue value={formatWindSpeed(weather.wind.speed, unit)} />
                            </p>
                        </div>
                    </div>

                    <div className="condition-item">
                        <span className="material-symbols-outlined">
                            fire_extinguisher
                        </span>
                        <div className="condition-info">
                            <p className="regular-txt">Pressure</p>
                            <p className="pressure-value-txt">
                                <AnimatedValue value={formatPressure(weather.main.pressure, unit)} />
                            </p>
                        </div>
                    </div>

                    <div className="condition-item">
                        <span className="material-symbols-outlined">
                            Visibility
                        </span>
                        <div className="condition-info">
                            <p className="regular-txt">Visibility</p>
                            <p className="visibility-value-txt">
                                <AnimatedValue value={formatVisibility(weather.visibility, unit)} />
                            </p>
                        </div>
                    </div>
                </div>
                <section className="hourly-forecast">
                    {hourly && hourly.length > 0 && (
                    <HourlyForecast hourly={hourly} unit={unit} />
                    )}   
                </section>
            </section>

            <section>

            <h3>Upcoming Days</h3>
            {forecast && forecast.length > 0 && (
                <Forecast forecast={forecast} unit={unit} />
            )}
            </section>


        </main>
    );




}

export default MainContent