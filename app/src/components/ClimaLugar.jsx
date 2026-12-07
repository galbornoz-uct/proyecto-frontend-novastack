import { useEffect, useState } from "react";

function describirCielo(codigo) {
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

export default function ClimaLugar({ lugar }) {
  const [respuesta, setRespuesta] = useState(null);

  useEffect(() => {
    const controlador = new AbortController();
    const limite = setTimeout(() => controlador.abort(), 15000);
    let vigente = true;
    async function consultar() {
      try {
        const url = new URL("https://api.open-meteo.com/v1/forecast");
        url.search = new URLSearchParams({ latitude: lugar.latitud, longitude: lugar.longitud,
          current: "temperature_2m,wind_speed_10m,weather_code", wind_speed_unit: "kmh", timezone: "America/Santiago" });
        const res = await fetch(url, { signal: controlador.signal });
        if (!res.ok) throw new Error("Error meteorológico");
        const { current } = await res.json();
        if (!current || !Number.isFinite(current.temperature_2m) || !Number.isFinite(current.wind_speed_10m)
          || !Number.isInteger(current.weather_code)) throw new Error("Datos incompletos");
        if (vigente) setRespuesta({ clave: lugar.id, clima: current });
      } catch {
        if (vigente) setRespuesta({ clave: lugar.id, error: "No pudimos cargar el clima. Intenta nuevamente más tarde." });
      } finally { clearTimeout(limite); }
    }
    consultar();
    return () => { vigente = false; clearTimeout(limite); controlador.abort(); };
  }, [lugar.id, lugar.latitud, lugar.longitud]);

  const actual = respuesta?.clave === lugar.id ? respuesta : null;
  const clima = actual?.clima;
  return (
    <section className="clima-ruta" aria-labelledby={`clima-${lugar.id}`}>
      <h3 id={`clima-${lugar.id}`}>Clima en la ruta</h3>
      {!actual && <p className="clima-estado" role="status">Cargando clima…</p>}
      {actual?.error && <p className="clima-estado" role="alert">{actual.error}</p>}
      {clima && <>
        <p>Temperatura: <span className="clima-temperatura">{clima.temperature_2m} °C</span></p>
        <p>Viento: <span className="clima-viento">{clima.wind_speed_10m} km/h</span></p>
        <p>Cielo: <span className="clima-cielo">{describirCielo(clima.weather_code)}</span></p>
        <p className="clima-aviso">{clima.temperature_2m < 8 ? "Hace frío: lleva abrigo."
          : clima.wind_speed_10m > 40 ? "Viento fuerte: evita los miradores."
            : "Confirma las condiciones de acceso antes de salir."}</p>
      </>}
      <p className="clima-fuente">Datos de <a href="https://open-meteo.com/">Open-Meteo</a>.</p>
    </section>
  );
}
