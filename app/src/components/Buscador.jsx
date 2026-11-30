import { useRef, useState } from "react";
import { Link } from "react-router";
import { catalogo } from "../contenidoSitio.js";
import { enlaceSitio } from "../enlacesSitio.js";
import "./Buscador.css";

const normalizar = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function Buscador({ placeholder = "Busca destinos, eventos o servicios" }) {
  const [consulta, setConsulta] = useState("");
  const [busqueda, setBusqueda] = useState(null);
  const campo = useRef(null);
  const palabras = normalizar(busqueda ?? "").split(/\s+/).filter(Boolean);
  const resultados = palabras.length ? catalogo.filter((item) =>
    palabras.every((palabra) => normalizar(`${item.titulo} ${item.categoria} ${item.etiquetas}`).includes(palabra))
  ) : [];

  function cerrar() { setBusqueda(null); }
  function cerrarConFoco() { cerrar(); campo.current?.focus(); }

  return (
    <div className="buscador-contenedor" onKeyDown={(event) => {
      if (event.key === "Escape") cerrarConFoco();
    }}>
      <form className="buscador" role="search" onSubmit={(event) => {
        event.preventDefault(); setBusqueda(consulta);
      }}>
        <label className="buscador-etiqueta" htmlFor="destino">¿Dónde quieres ir?</label>
        <input ref={campo} className="buscador-campo" type="search" id="destino" name="destino"
          placeholder={placeholder} value={consulta} aria-controls="resultados-contenido"
          onChange={(event) => { setConsulta(event.target.value); cerrar(); }} />
        <button className="buscador-boton" type="submit">Buscar</button>
      </form>
      {busqueda !== null && (
        <div className="buscador-resultados" id="resultados-contenido">
          <p role="status">{!palabras.length ? "Escribe qué te gustaría encontrar."
            : resultados.length ? `${resultados.length} ${resultados.length === 1 ? "resultado encontrado" : "resultados encontrados"}.`
              : "No encontramos resultados. Prueba con otro destino, evento o servicio."}</p>
          <ul aria-label="Resultados de búsqueda">
            {resultados.map((item) => (
              <li key={item.href + item.titulo}>
                {item.href.startsWith("/") ? (
                  <Link to={item.href} onClick={cerrar}><strong>{item.titulo}</strong><small>{item.descripcion}</small></Link>
                ) : (
                  <a href={enlaceSitio(item.href)}><strong>{item.titulo}</strong><small>{item.descripcion}</small></a>
                )}
              </li>
            ))}
          </ul>
          <button className="buscador-cerrar" type="button" onClick={cerrarConFoco}>Cerrar resultados</button>
        </div>
      )}
    </div>
  );
}
