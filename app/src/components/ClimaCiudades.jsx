import { useEffect, useId, useState } from "react";
import { ciudades, urlClima, validarClima, describirCielo } from "../datos/clima.js";
import "./ClimaCiudades.css";

export default function ClimaCiudades() {
  const id = useId();
  const [codigo, setCodigo] = useState("temuco");
  const [intento, setIntento] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const ciudad = ciudades.find((item) => item.codigo === codigo) ?? ciudades[0];
  const clave = `${ciudad.codigo}:${intento}`;

  useEffect(() => {
    const controlador = new AbortController();
    const vida = new AbortController();
    const limite = setTimeout(() => controlador.abort(), 15000);
    async function consultar() {
      try {
        const res = await fetch(urlClima(ciudad), { signal: controlador.signal });
        if (!res.ok) throw new Error(`Open-Meteo respondió ${res.status}`);
        const datos = validarClima(await res.json());
        if (!vida.signal.aborted) setRespuesta({ clave, datos });
      } catch {
        if (!vida.signal.aborted) setRespuesta({ clave, error: "No pudimos cargar el clima y el pronóstico. Revisa tu conexión o vuelve a intentarlo." });
      } finally { clearTimeout(limite); }
    }
    consultar();
    return () => { vida.abort(); clearTimeout(limite); controlador.abort(); };
  }, [ciudad, clave]);

  const resultado = respuesta?.clave === clave ? respuesta : null;
  const datos = resultado?.datos;
  return (
    <section className="clima-ciudades" aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>Clima detallado</h2>
      <label htmlFor={`${id}-ciudad`}>Ciudad</label>
      <select id={`${id}-ciudad`} value={codigo} onChange={(event) => setCodigo(event.target.value)}>
        {ciudades.map((item) => <option key={item.codigo} value={item.codigo}>{item.nombre}</option>)}
      </select>
      <p className="clima-ciudades__lugar">{ciudad.nombre}, La Araucanía</p>
      {!resultado && <p role="status">Cargando clima y pronóstico de {ciudad.nombre}…</p>}
      {resultado?.error && <div><p role="alert">{resultado.error}</p>
        <button type="button" onClick={() => setIntento((valor) => valor + 1)}>Reintentar clima</button></div>}
      {datos && <>
        <p className="clima-ciudades__temperatura">{datos.actual.temperature_2m} °C</p>
        <p>{describirCielo(datos.actual.weather_code)}</p>
        <dl className="clima-ciudades__detalles">
          <div><dt>Humedad</dt><dd>{datos.actual.relative_humidity_2m} %</dd></div>
          <div><dt>Viento</dt><dd>{datos.actual.wind_speed_10m} km/h</dd></div>
          <div><dt>Sensación térmica</dt><dd>{datos.actual.apparent_temperature} °C</dd></div>
        </dl>
        <h3>Pronóstico</h3>
        <ul className="clima-ciudades__pronostico">{datos.pronostico.map((dia, i) => <li key={dia.fecha}>
          <h4>{["Hoy", "Mañana", "Pasado mañana"][i]}</h4>
          <time dateTime={dia.fecha}>{dia.fecha.split("-").reverse().join("/")}</time>
          <p>{describirCielo(dia.codigo)}</p>
          <p>Máx. {dia.maxima} °C</p><p>Mín. {dia.minima} °C</p>
        </li>)}</ul>
      </>}
      <p className="clima-ciudades__fuente">Datos de <a href="https://open-meteo.com/">Open-Meteo</a>. Pronóstico orientativo para cada ciudad, con fechas de Chile.</p>
    </section>
  );
}
