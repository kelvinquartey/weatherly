export function getWeatherBackground(weatherId) {
  if (!weatherId) return "/bg/bg.jpg";

  if (weatherId >= 200 && weatherId < 300) return  "/bg/thunderstorm.jpg";
  else if (weatherId <= 321) return  '/bg/drizzle.jpg'
  else if (weatherId <= 531) return  '/bg/rain.jpg'
  else if (weatherId <= 622) return  '/bg/snow.jpg'
  else if (weatherId <= 781) return  '/bg/fog-mist.jpg'
  else if (weatherId === 800) return  '/bg/clear-sky.jpg'
  else if (weatherId > 800) return  '/bg/cloudy-sky.jpg'

}
