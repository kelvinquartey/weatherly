
export function getWeatherImage(weatherId) {
    let file = "clear.svg";

    if (weatherId >= 200 && weatherId < 300) file =  "thunderstorm.svg";
    else if (weatherId <= 321) file =  'drizzle.svg'
    else if (weatherId <= 531) file =  'rain.svg'
    else if (weatherId <= 622) file =  'snow.svg'
    else if (weatherId <= 781) file =  'atmosphere.svg'
    else if (weatherId === 800) file =  'clear.svg'
    else if (weatherId > 800) file =  'clouds.svg'

    return new URL(`../images/weather/${file}`, import.meta.url).href;
}
