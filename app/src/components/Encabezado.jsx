import { useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { enlaceSitio } from "../enlacesSitio.js";
import "./Encabezado.css";

// Vistas de la app React (contrato del Laboratorio 07).
// Se navegan con NavLink, sin recargar la página.
const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Rutas", ruta: "/rutas" },
  { texto: "Proponer ruta", ruta: "/proponer-ruta" },
];

const paginasEstaticas = [
  { texto: "Lugares de interés", pagina: "pages/lugares.html" },
  { texto: "Clima", pagina: "pages/clima.html" },
  { texto: "Eventos", pagina: "pages/eventos.html" },
  { texto: "Explorar", pagina: "pages/explorar.html" },
  { texto: "Guías de viaje", pagina: "pages/guias.html" },
];

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);

  function cerrarMenu() {
    setAbierto(false);
  }

  return (
    <header className={`navegacion-principal menu-listo${abierto ? " menu-abierto" : ""}`} onKeyDown={(event) => {
      if (event.key === "Escape" && abierto) {
        cerrarMenu();
        boton.current?.focus();
      }
    }}>
      <Link className="logo" to="/" aria-label="EcoRuta - Ir al inicio" onClick={cerrarMenu}>
        EcoRuta
      </Link>
      <button ref={boton} className="menu-boton" type="button" aria-expanded={abierto}
        aria-controls="menu-principal" aria-label={abierto ? "Cerrar menú principal" : "Abrir menú principal"}
        onClick={() => setAbierto(!abierto)}><span aria-hidden="true">☰</span></button>
      <nav id="menu-principal" aria-label="Navegación principal" onClick={(event) => {
        if (event.target.closest("a")) {
          cerrarMenu();
          if (window.matchMedia("(max-width: 767.98px)").matches) boton.current?.focus();
        }
      }}>
        <ul>
          {enlaces.map(({ texto, ruta }) => (
            <li key={ruta}>
              {/* "end" en Inicio: "/" no debe quedar activo en /rutas */}
              <NavLink to={ruta} end={ruta === "/"}>
                {texto}
              </NavLink>
            </li>
          ))}

          {paginasEstaticas.map(({ texto, pagina }) => (
            <li key={pagina}>
              <a href={enlaceSitio(pagina)}>{texto}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
