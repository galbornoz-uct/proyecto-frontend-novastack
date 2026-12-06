export default function TarjetaGastronomia({
  id,
  tipo,
  nombre,
  imagen,
  alt,
  descripcion,
  ubicacion,
  enlace,
}) {
  return (
    <article className="tarjeta-gastronomia" id={id}>
      <figure className="tarjeta-gastronomia__figura">
        <img
          src={imagen}
          alt={alt}
          width="900"
          height="600"
          loading="lazy"
          decoding="async"
        />
        <figcaption>Fotografía del local</figcaption>
      </figure>
      <div className="tarjeta-gastronomia__contenido">
        <p className="tarjeta-gastronomia__tipo">{tipo}</p>
        <h3>{nombre}</h3>
        <p className="tarjeta-gastronomia__descripcion">{descripcion}</p>
        <p className="tarjeta-gastronomia__ubicacion">
          <strong>Ubicación:</strong> {ubicacion}
        </p>
        <a
          className="tarjeta-gastronomia__enlace"
          href={enlace}
          target="_blank"
          rel="noreferrer"
        >
          Ver ubicación y ficha de {nombre} en OpenStreetMap
        </a>
      </div>
    </article>
  );
}
