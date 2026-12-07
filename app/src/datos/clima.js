// Centros urbanos consultados en el geocodificador de Open-Meteo (La Araucanía).
export const ciudades = [
  { codigo: "temuco", nombre: "Temuco", latitud: -38.73628, longitud: -72.59738 },
  { codigo: "pucon", nombre: "Pucón", latitud: -39.28223, longitud: -71.95427 },
  { codigo: "villarrica", nombre: "Villarrica", latitud: -39.28569, longitud: -72.2279 },
  { codigo: "cunco", nombre: "Cunco", latitud: -38.93181, longitud: -72.03151 },
  { codigo: "curacautin", nombre: "Curacautín", latitud: -38.44064, longitud: -71.88923 },
  { codigo: "angol", nombre: "Angol", latitud: -37.79519, longitud: -72.71636 },
  { codigo: "lonquimay", nombre: "Lonquimay", latitud: -38.45389, longitud: -71.37049 },
  { codigo: "melipeuco", nombre: "Melipeuco", latitud: -38.85243, longitud: -71.69334 },
  { codigo: "carahue", nombre: "Carahue", latitud: -38.71122, longitud: -73.16101 },
];

export function urlClima(ciudad) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({ latitude: ciudad.latitud, longitude: ciudad.longitud,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    wind_speed_unit: "kmh", forecast_days: "3", timezone: "America/Santiago" });
  return url;
}

export function describirCielo(codigo) {
  if (codigo === 0) return "Despejado";
  if (codigo >= 1 && codigo <= 3) return "Parcialmente nublado o nublado";
  if (codigo === 45 || codigo === 48) return "Niebla";
  if (codigo >= 51 && codigo <= 57) return "Llovizna";
  if (codigo >= 61 && codigo <= 67) return "Lluvia";
  if (codigo >= 71 && codigo <= 77) return "Nieve";
  if (codigo >= 80 && codigo <= 82) return "Chubascos";
  if (codigo === 85 || codigo === 86) return "Chubascos de nieve";
  if (codigo >= 95 && codigo <= 99) return "Tormenta";
  return "Condición no disponible";
}

export function validarClima(datos) {
  const { current, daily } = datos ?? {};
  const campos = ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "wind_speed_10m"];
  if (!current || !campos.every((campo) => Number.isFinite(current[campo]))
    || !Number.isInteger(current.weather_code) || !daily
    || !["time", "weather_code", "temperature_2m_max", "temperature_2m_min"].every((campo) => Array.isArray(daily[campo]) && daily[campo].length >= 3)
    || !daily.time.slice(0, 3).every((fecha) => typeof fecha === "string" && /^\d{4}-\d{2}-\d{2}$/.test(fecha))
    || !daily.weather_code.slice(0, 3).every(Number.isInteger)
    || !daily.temperature_2m_max.slice(0, 3).every(Number.isFinite)
    || !daily.temperature_2m_min.slice(0, 3).every(Number.isFinite)) {
    throw new Error("La respuesta meteorológica está incompleta.");
  }
  return { actual: current, pronostico: daily.time.slice(0, 3).map((fecha, i) => ({ fecha,
    codigo: daily.weather_code[i], maxima: daily.temperature_2m_max[i], minima: daily.temperature_2m_min[i] })) };
}
