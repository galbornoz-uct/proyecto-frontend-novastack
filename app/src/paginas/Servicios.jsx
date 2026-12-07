import { useRef } from "react";
import { enlaceSitio } from "../enlacesSitio.js";
import "./Servicios.css";

const alojamientos = [
  {
    nombre: "Hostal Bosque Sur",
    ubicacion: "Temuco, La Araucanía",
    servicio: "Habitaciones privadas y compartidas.",
  },
  {
    nombre: "Cabañas del Lago",
    ubicacion: "Villarrica, La Araucanía",
    servicio: "Cabañas familiares con cocina equipada.",
  },
];

const transportes = [
  {
    nombre: "Traslados Araucanía",
    ubicacion: "Temuco, La Araucanía",
    servicio: "Traslados turísticos y viajes programados.",
  },
  {
    nombre: "Ruta Volcánica",
    ubicacion: "Pucón, La Araucanía",
    servicio: "Transporte hacia destinos turísticos.",
  },
];

const consejosAlojamiento = [
  "Confirma la ubicación, disponibilidad y accesibilidad directamente con el alojamiento.",
  "Consulta el precio total, los servicios incluidos y las condiciones de cancelación.",
  "Revisa los horarios de llegada y salida y cómo llegar desde tu punto de arribo.",
];

const consejosTransporte = [
  "Confirma horarios, puntos de salida y llegada y opciones de regreso con el operador.",
  "Consulta el costo total, la reserva, las condiciones para equipaje y la accesibilidad antes de contratar.",
  "Deja margen entre conexiones y revisa las condiciones de acceso al destino antes de salir.",
];

function TarjetaServicio({ nombre, ubicacion, servicio }) {
  return (
    <article>
      <p className="ejemplo-servicio">
        Ejemplo ilustrativo · Ficticio
      </p>

      <h3>{nombre}</h3>

      <p>Ubicación del ejemplo: {ubicacion}</p>

      <p>Servicio ilustrativo: {servicio}</p>

      <p className="pendiente-servicio">
        Tarifa real: pendiente de verificación. No se publica un precio confirmado.
      </p>

      <p>
        Contacto y dirección: pendientes de verificación; no disponibles.
      </p>
    </article>
  );
}

function ConsejosServicio({ titulo, consejos, etiqueta }) {
  return (
    <aside
      className="consejos-servicios"
      aria-label={etiqueta}
    >
      <h3>{titulo}</h3>

      <ul>
        {consejos.map((consejo) => (
          <li key={consejo}>{consejo}</li>
        ))}
      </ul>
    </aside>
  );
}

export default function Servicios() {
  const contenido = useRef(null);

  function irASeccion(event, id) {
    // El desplazamiento es local: no cambia el hash que utiliza HashRouter.
    event.preventDefault();
    const destino = contenido.current?.querySelector(`#${id}`);
    destino?.focus({ preventScroll: true });
    destino?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <div className="pagina-servicios" ref={contenido}>

      <section className="banner-servicios">
        <h1>Servicios para tu viaje</h1>

        <p>
          Prepara tu estadía, organiza tus traslados y descubre la gastronomía local.
        </p>

        <nav
          aria-label="Secciones de servicios"
          className="accesos-servicios"
        >
          <a href="#/servicios" aria-controls="alojamiento" onClick={(event) => irASeccion(event, "alojamiento")}>Alojamiento</a>
          <a href="#/servicios" aria-controls="transporte" onClick={(event) => irASeccion(event, "transporte")}>Transporte</a>
          <a href="#/servicios" aria-controls="gastronomia" onClick={(event) => irASeccion(event, "gastronomia")}>Gastronomía local</a>
        </nav>
      </section>

      <section
        className="seccion-servicios"
        id="alojamiento"
        tabIndex={-1}
        aria-labelledby="titulo-alojamiento"
      >
        <h2 id="titulo-alojamiento">Alojamiento</h2>

        <p>
          Compara tipos de alojamiento según tu presupuesto,
          necesidades de accesibilidad y forma de viajar.
        </p>

        <p className="aviso">
          Los siguientes alojamientos son ejemplos ilustrativos ficticios,
          no establecimientos verificados ni ofertas de reserva.
        </p>

        <div className="tarjetas-servicios">
          {alojamientos.map((alojamiento) => (
            <TarjetaServicio
              key={alojamiento.nombre}
              {...alojamiento}
            />
          ))}
        </div>

        <ConsejosServicio
          titulo="Antes de reservar"
          etiqueta="Antes de reservar alojamiento"
          consejos={consejosAlojamiento}
        />
      </section>

      <section
        className="seccion-servicios"
        id="transporte"
        tabIndex={-1}
        aria-labelledby="titulo-transporte"
      >
        <h2 id="titulo-transporte">Transporte</h2>

        <p>
          Conoce alternativas para desplazarte por la región.
        </p>

        <p className="aviso">
          Los siguientes servicios de transporte son ejemplos ilustrativos
          ficticios, no empresas verificadas ni servicios disponibles para contratar.
        </p>

        <div className="tarjetas-servicios">
          {transportes.map((transporte) => (
            <TarjetaServicio
              key={transporte.nombre}
              {...transporte}
            />
          ))}
        </div>

        <ConsejosServicio
          titulo="Organiza tus traslados"
          etiqueta="Antes de organizar tus traslados"
          consejos={consejosTransporte}
        />
      </section>

      <section
        className="seccion-servicios"
        id="gastronomia"
        tabIndex={-1}
        aria-labelledby="titulo-gastronomia"
      >
        <h2 id="titulo-gastronomia">Gastronomía local</h2>

        <p>
          Explora la sección de gastronomía local. Confirma horarios,
          precios y disponibilidad directamente con cada establecimiento
          antes de visitar.
        </p>

        <a
          className="enlace-gastronomia"
          href={enlaceSitio("pages/gastronomia.html")}
        >
          Explorar gastronomía local
        </a>
      </section>

    </div>
  );
}
