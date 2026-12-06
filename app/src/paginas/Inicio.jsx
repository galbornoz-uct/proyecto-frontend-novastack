import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { API_URL } from "../api.js";
import BannerPrincipal from "../components/BannerPrincipal.jsx";
import ListaRutas from "../components/ListaRutas.jsx";
import Sugerencias from "../components/Sugerencias.jsx";
import ClimaActual from "../components/ClimaActual.jsx";
import BuscadorUbicacion from "../components/BuscadorUbicacion.jsx";
import TarjetaEventos from "../components/TarjetaEventos.jsx";
import BloqueInformativo from "../components/BloqueInformativo.jsx";
import { enlaceSitio } from "../enlacesSitio.js";
import "./Inicio.css";

const eventos = [
  { id: "mogekonmen", nombre: "Festival de Gastronomía Mapuche MOGEKONMEN",
    informacion: "30 de octubre al 1 de noviembre de 2026 — Curarrehue, La Araucanía",
    enlace: "https://temucotelevision.cl/web/2026/10/12/festival-de-gastronomia-mapuche-mogekonmen-regresa-a-kurarewe-el-30-y-31-de-octubre-y-1-de-noviembre/" },
  { id: "exposofo", nombre: "EXPOSOFO 2026", informacion: "19 al 22 de noviembre de 2026 — Parque SOFO, Temuco", enlace: "https://exposofo.cl/" },
  { id: "trekking", nombre: "Trekking Guiado", informacion: "Fecha por confirmar — Senderos de La Araucanía. Información oficial del evento pendiente de confirmación.", enlace: enlaceSitio("pages/eventos.html#evento-trekking") },
];

export default function Inicio() {
  const { state } = useLocation();
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (state?.scrollTo !== "mapa") {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById("mapa")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [state]);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarRutas() {
      setCargando(true);
      setError("");

      try {
        const respuesta = await fetch(`${API_URL}/rutas`, {
          signal: controlador.signal,
        });

        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos)) {
          throw new Error("La respuesta de la API no es válida.");
        }

        setRutas(datos);
      } catch (errorCarga) {
        if (errorCarga.name !== "AbortError") {
          setRutas([]);
          setError("No se pudieron cargar las rutas. Intenta nuevamente.");
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarRutas();

    return () => controlador.abort();
  }, []);

  return (
    <div className="pagina-inicio">
      <BannerPrincipal
        titulo="Explora la Araucanía"
      />
      <div className="inicio-distribucion">
        <TarjetaEventos titulo="Próximos eventos" eventos={eventos} />
        <div className="inicio-mapa" id="mapa">
          <BuscadorUbicacion titulo="Mapa de La Araucanía" />
        </div>
        <ClimaActual />
        <BloqueInformativo titulo="Explorar La Araucanía" secciones={["Explorar La Araucanía", "Servicios para tu viaje"]} />
      </div>
      <div className="inicio-rutas">
        {cargando && (
          <p className="estado" role="status">
            Cargando rutas destacadas...
          </p>
        )}

        {error && (
          <p className="estado error" role="alert">
            {error}
          </p>
        )}

        {!cargando && !error && rutas.length === 0 && (
          <p className="estado" role="status">
            No hay rutas disponibles por el momento.
          </p>
        )}

        {!cargando && !error && rutas.length > 0 && (
          <ListaRutas
            rutas={rutas.slice(0, 3)}
            titulo="Rutas destacadas"
          />
        )}

        {!cargando && !error && rutas.length > 3 && (
          <ListaRutas
            rutas={rutas.slice(3)}
            titulo="Más rutas para descubrir"
          />
        )}

        <Link to="/rutas" className="boton">
          Ver todas las rutas
        </Link>
      </div>
      <div className="inicio-comunidad">
        <Sugerencias />
      </div>
    </div>
  );
}
