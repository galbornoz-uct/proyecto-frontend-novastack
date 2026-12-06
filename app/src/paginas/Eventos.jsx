import { eventos } from "../datos/eventos.js";
import TarjetaEventoDetalle from "../components/TarjetaEventoDetalle.jsx";
import "./Eventos.css";

export default function Eventos() {
  return (
    <div className="pagina-eventos vista-eventos">
      <section className="eventos-hero" aria-labelledby="titulo-eventos">
        <img src="https://chile.travel/wp-content/uploads/2024/08/6bf4eec2-5-panoramas-imperdibles-de-la-region-de-la-araucania.jpg" alt="Paisaje natural de La Araucanía" />
        <div className="eventos-hero-contenido">
          <span className="eventos-etiqueta-hero">Naturaleza · Cultura · Aventura</span>
          <h1 id="titulo-eventos">Agenda de <span>eventos</span></h1>
          <p>Descubre actividades y experiencias para disfrutar de la naturaleza y la cultura del sur de Chile.</p>
        </div>
      </section>
      <section className="eventos-contenido" id="listado-eventos" aria-labelledby="subtitulo-eventos">
        <div className="eventos-encabezado">
          <div><p className="eventos-sobretitulo">Agenda de experiencias</p>
            <h2 id="subtitulo-eventos">Agenda de eventos</h2>
            <p>Consulta las ediciones realizadas y las actividades que aún no tienen fecha confirmada.</p></div>
          <span className="eventos-cantidad">{eventos.length} actividades</span>
        </div>
        <ul className="eventos-grid">{eventos.map((evento) => <TarjetaEventoDetalle key={evento.id} evento={evento} />)}</ul>
        <p className="eventos-nota">Las imágenes son ilustrativas. Consulta los enlaces para revisar información y disponibilidad actualizadas.</p>
      </section>
    </div>
  );
}
