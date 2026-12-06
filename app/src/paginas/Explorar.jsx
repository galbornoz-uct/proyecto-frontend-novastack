import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { enlaceSitio } from "../enlacesSitio.js";
import "./Explorar.css";

function EnlaceExplorar({ href, children, ...props }) {
  const { pathname } = useLocation();
  if (href.startsWith("#")) return <Link to={pathname} state={{ scrollTo: href.slice(1) }} {...props}>{children}</Link>;
  if (href === "lugares.html") return <Link to="/lugares" {...props}>{children}</Link>;
  if (href === "emprendimientos.html") return <Link to="/emprendimientos" {...props}>{children}</Link>;
  if (href === "../aplicacion/#/rutas") return <Link to="/rutas" {...props}>{children}</Link>;
  if (href === "../index.html#mapa") return <Link to="/" state={{ scrollTo: "mapa" }} {...props}>{children}</Link>;
  return <a href={enlaceSitio("pages/" + href)} {...props}>{children}</a>;
}

export default function Explorar() {
  const { state, key } = useLocation();
  useEffect(() => {
    if (!state?.scrollTo) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(state.scrollTo)?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [state, key]);
  return (
    <div className="vista-explorar">

    <section className="presentacion" aria-labelledby="titulo">
      <div className="presentacion-contenido">
        <p className="etiqueta">Catálogo turístico · La Araucanía</p>
        <h1 id="titulo">Un lugar para empezar tu próxima salida</h1>
        <p>Descubre destinos, rutas y lugares de interés de la región. Compara alternativas y reúne lo necesario para planificar tu viaje.</p>
        <nav aria-label="Secciones del catálogo">
          <ul className="accesos">
            <li><EnlaceExplorar className="boton boton-dorado" href="#destinos">Destinos populares</EnlaceExplorar></li>
            <li><EnlaceExplorar className="boton boton-claro" href="#lugares">Lugares de interés</EnlaceExplorar></li>
            <li><EnlaceExplorar className="boton boton-claro" href="#actividades">Rutas y actividades</EnlaceExplorar></li>
          </ul>
        </nav>
      </div>
    </section>
    <div className="contenido-catalogo">
      <aside className="aviso" aria-label="Estado de la información">
        <p><strong>Planifica con información confirmada.</strong> Los horarios, tarifas, accesos y recorridos que no han sido verificados se indican como pendientes. Confírmalos con la administración del lugar antes de viajar.</p>
      </aside>
      <section id="destinos" className="seccion-catalogo" aria-labelledby="titulo-destinos">
        <div className="cabecera-seccion">
          <p className="etiqueta">Elige tu destino</p>
          <h2 id="titulo-destinos">Destinos populares</h2>
          <p>Conoce los destinos contemplados en EcoRuta y compara sus propuestas.</p>
        </div>
        <div className="catalogo">
          <article className="tarjeta">
            <p className="etiqueta">Destino</p>
            <h3>Pucón</h3>
            <p className="ubicacion"><strong>Ubicación:</strong> Pucón, La Araucanía.</p>
            <p>Conoce sus lagos, volcanes y paisajes naturales.</p>
            <p className="pendiente"><span className="estado">Por verificar</span> Horarios, tarifas y condiciones de visita.</p>
          </article>
          <article className="tarjeta">
            <p className="etiqueta">Destino</p>
            <h3>Villarrica</h3>
            <p className="ubicacion"><strong>Ubicación:</strong> Villarrica, La Araucanía.</p>
            <p>Descubre sus playas, cultura y atractivos turísticos.</p>
            <p className="pendiente"><span className="estado">Por verificar</span> Horarios, tarifas y condiciones de visita.</p>
          </article>
          <article className="tarjeta">
            <p className="etiqueta">Área natural</p>
            <h3>Parque Nacional Conguillío</h3>
            <p className="ubicacion"><strong>Ubicación:</strong> La Araucanía. Acceso específico pendiente de confirmar.</p>
            <p>Explora sus senderos, bosques y paisajes volcánicos.</p>
            <p className="pendiente"><span className="estado">Por verificar</span> Horarios, tarifas y condiciones de visita.</p>
          </article>
        </div>
      </section>
      <section id="lugares" className="seccion-catalogo" aria-labelledby="titulo-lugares">
        <div className="cabecera-seccion">
          <p className="etiqueta">Naturaleza y cultura</p>
          <h2 id="titulo-lugares">Lugares de interés en Temuco</h2>
          <p>Una vista rápida de tres lugares de la ciudad. Sus fichas completas y el cálculo de distancia están en la página Lugares de interés.</p>
        </div>
        <ul className="catalogo catalogo-breve" role="list">
          <li className="tarjeta tarjeta-breve">
            <p className="etiqueta">Naturaleza</p>
            <h3>Cerro Ñielol</h3>
            <p>Monumento natural con senderos y vistas panorámicas.</p>
          </li>
          <li className="tarjeta tarjeta-breve">
            <p className="etiqueta">Cultura</p>
            <h3>Museo Regional de la Araucanía</h3>
            <p>Un espacio para conocer el patrimonio cultural y la historia regional.</p>
          </li>
          <li className="tarjeta tarjeta-breve">
            <p className="etiqueta">Cultura</p>
            <h3>Pabellón Araucanía</h3>
            <p>Espacio cultural y arquitectónico a los pies del Cerro Ñielol.</p>
          </li>
        </ul>
        <p className="enlace-seccion"><EnlaceExplorar className="boton" href="lugares.html">Ver lugares y consultar distancias</EnlaceExplorar></p>
      </section>
      <section id="actividades" className="seccion-catalogo" aria-labelledby="titulo-actividades">
        <div className="cabecera-seccion">
          <p className="etiqueta">Explora a tu ritmo</p>
          <h2 id="titulo-actividades">Rutas y actividades</h2>
          <p>Las rutas están pendientes de completar. Estas fichas no representan itinerarios habilitados ni recorridos oficiales.</p>
        </div>
        <div className="catalogo catalogo-actividades">
          <article className="tarjeta tarjeta-ruta">
            <p className="etiqueta">Ruta pendiente</p>
            <h3>Recorrido de senderismo por definir</h3>
            <p>Recorrido a pie. <span className="ubicacion"><strong>Ubicación:</strong> pendiente de confirmar.</span></p>
            <p className="pendiente"><span className="estado">Por confirmar</span> Nombre, trazado, distancia, duración y dificultad.</p>
          </article>
          <article className="tarjeta tarjeta-ruta">
            <p className="etiqueta">Ruta pendiente</p>
            <h3>Recorrido de ciclismo por definir</h3>
            <p>Recorrido en bicicleta. <span className="ubicacion"><strong>Ubicación:</strong> pendiente de confirmar.</span></p>
            <p className="pendiente"><span className="estado">Por confirmar</span> Nombre, trazado, distancia, duración y dificultad.</p>
          </article>
        </div>
        <p className="enlace-seccion"><EnlaceExplorar className="boton" href="../aplicacion/#/rutas">Ver catálogo de rutas de ejemplo</EnlaceExplorar></p>
        <p className="otras-actividades"><strong>Otras actividades contempladas:</strong> camping y turismo sustentable. <span className="estado">Pendiente</span> Lugares habilitados y prestadores por confirmar.</p>
      </section>
      <section className="panel panel-pasos" aria-labelledby="titulo-planificar">
        <p className="etiqueta">Antes de salir</p>
        <h2 id="titulo-planificar">Prepara tu próxima salida</h2>
        <ol className="pasos" role="list">
          <li><h3>Elige y confirma</h3><p>Revisa el destino y confirma los accesos, tarifas y horarios con sus responsables.</p></li>
          <li><h3>Organiza tu viaje</h3><p>Consulta el clima y prepara tu transporte y equipamiento.</p><EnlaceExplorar href="clima.html">Consultar sección de clima →</EnlaceExplorar></li>
          <li><h3>Cuida el entorno</h3><p>Respeta la señalización, utiliza senderos habilitados y lleva tus residuos de regreso.</p></li>
        </ol>
      </section>
      <section className="recursos" aria-labelledby="titulo-recursos">
        <div className="cabecera-seccion">
          <p className="etiqueta">Más recursos</p>
          <h2 id="titulo-recursos">Complementa tu viaje</h2>
        </div>
        <div className="complementos">
          <section className="panel" id="mapa" aria-labelledby="titulo-mapa">
            <h3 id="titulo-mapa">Ubicación de los recorridos</h3>
            <p>Busca lugares de Chile y consulta sus coordenadas en el mapa interactivo de Inicio.</p>
            <EnlaceExplorar href="../index.html#mapa">Ver mapa turístico →</EnlaceExplorar>
          </section>
          <section className="panel" id="servicios" aria-labelledby="titulo-servicios">
            <h3 id="titulo-servicios">Servicios turísticos</h3>
            <ul><li>Alojamiento</li><li>Transporte</li><li>Guías turísticos</li><li>Equipamiento recomendado</li></ul>
            <EnlaceExplorar href="servicios.html">Consultar servicios →</EnlaceExplorar>
          </section>
          <section className="panel" id="emprendimientos" aria-labelledby="titulo-emprendimientos">
            <h3 id="titulo-emprendimientos">Emprendimientos locales</h3>
            <p>Conoce emprendimientos de La Araucanía, sus productos y rangos de precios.</p>
            <EnlaceExplorar href="emprendimientos.html">Ver emprendimientos locales →</EnlaceExplorar>
          </section>
        </div>
      </section>
    </div>
  
    </div>
  );
}
