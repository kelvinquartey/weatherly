import '../css/SideBar.css'
import { getWeatherImage } from '../utils/getWeatherImage';
import { getFullDate } from '../utils/getCurrentDate';
import { useState, useEffect } from 'react';
import { formatTemp } from '../utils/units';
import AnimatedValue from './AnimatedValue';


const SideBar = ({  weather, loading, error, unit }) => {

    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        if (weather) {
        setAnimate(true);
        const t = setTimeout(() => setAnimate(false), 300);
        return () => clearTimeout(t);
        }
    }, [weather?.name]);

    const pageReady = weather && !loading && !error;

    return (
    <aside className={`sidebar ${animate ? "fade" : ""}`}>
        <section className={`sidebar-inner ${animate ? "fade" : ""}`}>
            {weather && !error &&  
            <div className="sidebar-city">
                <span className="material-symbols-outlined">
                    location_on
                </span>
                <h3 className="city-name">{weather.name}</h3>
            </div>}

            <div className="sidebar-weather">
                {pageReady && (
                    <div className="weather-summary-container">
                        <img src={getWeatherImage(weather.weather[0].id)}  alt={weather.weather[0].description} className="weather-summary-img"/>
                        <div className="weather-summary-info">
                            <h3 className="condition-txt regular-txt">{weather.weather[0].main}</h3>
                            <h1 className="temp-txt">
                                <AnimatedValue value={formatTemp(weather.main.temp, unit)} />
                            </h1>
                        </div>
                        <p className="feels-like-txt">
                            Feels like <AnimatedValue value={formatTemp(weather.main.feels_like, unit)} />
                        </p>
                        <p className="today-date">{getFullDate()}</p>
                    </div>
                )}
            </div>
        </section>
    </aside>
    );

}

export default SideBar
