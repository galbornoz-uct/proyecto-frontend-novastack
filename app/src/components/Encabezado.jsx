import { useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import "./Encabezado.css";

// Vistas de la app React (contrato del Laboratorio 07).
// Se navegan con NavLink, sin recargar la página.
const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Rutas", ruta: "/rutas" },
  { texto: "Proponer ruta", ruta: "/proponer-ruta" },
  { texto: "Mapa", ruta: "/#mapa" },
  { texto: "Lugares de interés", ruta: "/lugares" },
  { texto: "Clima", ruta: "/clima" },
  { texto: "Eventos", ruta: "/eventos" },
  { texto: "Explorar", ruta: "/explorar" },
  { texto: "Guías de viaje", ruta: "/guias" },
  { texto: "Servicios", ruta: "/servicios" },
  { texto: "Emprendimientos", ruta: "/emprendimientos" },
  { texto: "Gastronomía", ruta: "/gastronomia" },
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
              {ruta.includes("#") ? <Link to={ruta}>{texto}</Link> :
                <NavLink to={ruta} end={ruta === "/"}>{texto}</NavLink>}
            </li>
          ))}

        </ul>
      </nav>
    </header>
  );
}
