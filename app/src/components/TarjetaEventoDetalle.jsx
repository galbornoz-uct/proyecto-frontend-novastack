export default function TarjetaEventoDetalle({ evento }) {
  const imagen = evento.imagen.startsWith("https:") ? evento.imagen : `${import.meta.env.BASE_URL}img/${evento.imagen}`;
  return (
    <li>
      <article className="evento-tarjeta" aria-labelledby={`evento-${evento.id}`}>
        <div className="evento-imagen">
          <img src={imagen} alt={evento.alt} loading="lazy" width="900" height="600" />
          <span className="evento-categoria">{evento.categoria}</span>
        </div>
        <div className="evento-detalle">
          <p className="evento-fecha">{evento.fecha}{evento.enlace && ` · ${evento.estado}`}</p>
          <h3 id={`evento-${evento.id}`}>{evento.nombre}</h3>
          <p className="evento-ubicacion">{evento.ubicacion}</p>
          <p className="evento-descripcion">{evento.descripcion}</p>
          {evento.enlace ? <a className="evento-boton" href={evento.enlace}>Más información sobre {evento.nombre} <span aria-hidden="true">→</span></a>
            : <p className="evento-aviso">{evento.estado}</p>}
        </div>
      </article>
    </li>
  );
}
