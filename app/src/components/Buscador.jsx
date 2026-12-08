import { useEffect, useId, useRef, useState } from "react";
import EnlaceContenido from "./EnlaceContenido.jsx";
import { catalogo } from "../contenidoSitio.js";
import "./Buscador.css";

const normalizar = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function Buscador({ placeholder = "Busca destinos, eventos o servicios" }) {
  const id = useId();
  const [consulta, setConsulta] = useState("");
  const [abierto, setAbierto] = useState(false);
  const campo = useRef(null);
  const contenedor = useRef(null);
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
  const resultados = palabras.length ? catalogo.filter((item) =>
    palabras.every((palabra) => normalizar(`${item.titulo} ${item.categoria} ${item.etiquetas}`).includes(palabra))
  ) : [];

  useEffect(() => {
    function cerrarFuera(event) {
      if (!contenedor.current?.contains(event.target)) setAbierto(false);
    }
    document.addEventListener("pointerdown", cerrarFuera);
    return () => document.removeEventListener("pointerdown", cerrarFuera);
  }, []);

  function cerrarConFoco() { setAbierto(false); campo.current?.focus(); }
  function teclado(event) {
    if (event.key === "Escape") { cerrarConFoco(); return; }
    if (!abierto || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
    const enlaces = [...contenedor.current.querySelectorAll(".buscador-resultados a")];
    if (!enlaces.length) return;
    event.preventDefault();
    const actual = enlaces.indexOf(document.activeElement);
    const siguiente = actual < 0 ? (event.key === "ArrowDown" ? 0 : enlaces.length - 1)
      : (actual + (event.key === "ArrowDown" ? 1 : -1) + enlaces.length) % enlaces.length;
    enlaces[siguiente].focus();
  }

  return (
    <div ref={contenedor} className="buscador-contenedor" onKeyDown={teclado}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setAbierto(false); }}>
      <form className="buscador" role="search" onSubmit={(event) => {
        event.preventDefault(); setAbierto(true);
      }}>
        <label className="buscador-etiqueta" htmlFor={`${id}-destino`}>¿Dónde quieres ir?</label>
        <input ref={campo} className="buscador-campo" type="search" id={`${id}-destino`} name="destino"
          placeholder={placeholder} value={consulta} aria-controls={abierto ? `${id}-resultados` : undefined}
          onChange={(event) => { setConsulta(event.target.value); setAbierto(Boolean(event.target.value.trim())); }} />
        <button className="buscador-boton" type="submit">Buscar</button>
      </form>
      {abierto && (
        <div className="buscador-resultados" id={`${id}-resultados`}>
          <p role="status">{!palabras.length ? "Escribe qué te gustaría encontrar."
            : resultados.length ? `${resultados.length} ${resultados.length === 1 ? "resultado encontrado" : "resultados encontrados"}.`
              : "No encontramos resultados. Prueba con otro destino, evento o servicio."}</p>
          <ul aria-label="Resultados de búsqueda">
            {resultados.map((item) => (
              <li key={item.href + item.titulo}>
                <EnlaceContenido href={item.href} onClick={() => setAbierto(false)}>
                  <strong>{item.titulo}</strong><small>{item.descripcion}</small>
                </EnlaceContenido>
              </li>
            ))}
          </ul>
          <button className="buscador-cerrar" type="button" onClick={cerrarConFoco}>Cerrar resultados</button>
        </div>
      )}
    </div>
  );
}
