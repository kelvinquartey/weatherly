export function formatTemp(tempC, unit = "metric") {
  if (tempC == null) return "--";

  if (unit === "imperial") {
    const fahrenheit = (tempC * 9) / 5 + 32;
    return `${Math.round(fahrenheit)} °F`;
  }

  return `${Math.round(tempC)} °C`;
}


export function formatWindSpeed(speedMs, unit = "metric") {
  if (speedMs == null) return "--";

  if (unit === "imperial") {
    const mph = speedMs * 2.23694;
    return `${mph.toFixed(1)} mph`;
  }

  return `${speedMs.toFixed(1)} m/s`;
}


export function formatVisibility(visibilityMeters, unit = "metric") {
  if (visibilityMeters == null) return "--";

  if (unit === "imperial") {
    const miles = visibilityMeters / 1609.34;
    return `${miles.toFixed(1)} mi`;
  }

  const km = visibilityMeters / 1000;
  return `${km.toFixed(1)} km`;
}


export function formatPressure(pressureHpa, unit = "metric") {
  if (pressureHpa == null) return "--";

  if (unit === "imperial") {
    const inHg = pressureHpa * 0.02953;
    return `${inHg.toFixed(2)} inHg`;
  }

  return `${pressureHpa} hPa`;
}
