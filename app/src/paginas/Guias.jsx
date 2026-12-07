import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { enlaceSitio } from "../enlacesSitio.js";
import "./Guias.css";

// App proporciona el encabezado, el elemento main y el pie de página.
export default function Guias() {
  const { hash } = useLocation();
  const preparacion = useRef(null);

  // HashRouter no desplaza automáticamente a los fragmentos de una vista.
  useEffect(() => {
    if (hash === "#prepara-visita") {
      preparacion.current?.focus({ preventScroll: true });
      preparacion.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [hash]);

  return (
    <div className="pagina-guias">
      <section className="banner-guias" aria-labelledby="titulo-guias">
        <div className="guias-contenedor">
          <p className="guias-etiqueta">EcoRuta · La Araucanía</p>
          <h1 id="titulo-guias">Prepara tu viaje por La Araucanía</h1>
          <p className="guias-bajada">Tu próxima visita empieza con una buena preparación.</p>
          <p>Elige tu destino, revisa el clima y descubre cómo disfrutar la región cuidando su naturaleza y sus comunidades.</p>
          <Link className="guias-boton" to="#prepara-visita">Prepara tu visita</Link>
        </div>
      </section>

      <div className="guias-contenedor guias-contenido">
        <section className="guias-estado" aria-labelledby="estado-guias">
          <h2 id="estado-guias">Guías de viaje disponibles</h2>
          <p className="guias-vacio">Actualmente no hay guías registrados</p>
          <p>EcoRuta aún no cuenta con fichas de guías turísticos. Mientras tanto, puedes usar estas orientaciones para preparar tu visita a La Araucanía.</p>
        </section>

        <section id="prepara-visita" ref={preparacion} tabIndex={-1} className="guias-preparacion" aria-labelledby="titulo-preparacion">
          <p className="guias-etiqueta">Antes de salir</p>
          <h2 id="titulo-preparacion">Prepara tu visita</h2>
          <p>Ten en cuenta estos tres aspectos al organizar tu viaje.</p>
          <div className="guias-tarjetas">
            <article className="guias-tarjeta">
              <span className="guias-numero" aria-hidden="true">01</span>
              <h3>Planifica tu destino</h3>
              <p>Elige los lugares que quieres conocer según tu tiempo, intereses y necesidades de accesibilidad.</p>
              <ul>
                <li>Confirma horarios, tarifas, reservas y condiciones de acceso con la administración de cada lugar.</li>
                <li>Organiza el transporte de ida y regreso, y deja margen para los traslados.</li>
                <li>Guarda la información necesaria para consultarla si no tienes conexión.</li>
              </ul>
              <a href={enlaceSitio("pages/explorar.html")}>Explorar destinos</a>
            </article>

            <article className="guias-tarjeta">
              <span className="guias-numero" aria-hidden="true">02</span>
              <h3>Consulta el clima</h3>
              <p>Revisa un pronóstico actualizado para el lugar y la fecha de tu visita, y vuelve a consultarlo antes de salir.</p>
              <ul>
                <li>Comprueba la temperatura, la lluvia y el viento en una fuente meteorológica oficial.</li>
                <li>Prepara ropa por capas, protección para la lluvia y calzado adecuado para la actividad.</li>
                <li>Adapta tus planes a las condiciones y revisa los avisos de la administración del destino.</li>
              </ul>
              <p className="guias-nota">La sección Clima de EcoRuta muestra datos de ejemplo; no es un pronóstico actualizado.</p>
              <a href={enlaceSitio("pages/clima.html")}>Ver sección Clima (datos de ejemplo)</a>
            </article>

            <article className="guias-tarjeta">
              <span className="guias-numero" aria-hidden="true">03</span>
              <h3>Viaja responsablemente</h3>
              <p>Cuida los espacios que visitas y respeta a quienes viven en ellos.</p>
              <ul>
                <li>Lleva tus residuos de regreso, usa una botella reutilizable y evita dejar huellas de tu visita.</li>
                <li>Sigue los senderos habilitados y la señalización; no alimentes animales ni extraigas plantas.</li>
                <li>Respeta las normas sobre el uso del fuego y las indicaciones de cada recinto.</li>
                <li>Respeta las costumbres locales y pide permiso antes de fotografiar a personas o ingresar a espacios comunitarios.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="guias-mapa" aria-labelledby="titulo-mapa">
          <div>
            <p className="guias-etiqueta">Sigue explorando</p>
            <h2 id="titulo-mapa">Descubre La Araucanía</h2>
            <p>Visita la sección del mapa en Inicio para consultar el buscador de ubicaciones de EcoRuta.</p>
          </div>
          <Link className="guias-boton" to="/#mapa">Ir al mapa de Inicio</Link>
        </section>
      </div>
    </div>
  );
}
