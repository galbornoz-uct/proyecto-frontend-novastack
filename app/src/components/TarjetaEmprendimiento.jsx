export default function TarjetaEmprendimiento({
  id,
  nombre,
  imagen,
  ubicacion,
  productos,
  precio,
  contacto,
  sustentabilidad,
}) {
  return (
    <article className="tarjeta-emprendimiento" id={id}>
      <img
        className="tarjeta-emprendimiento__imagen"
        src={imagen}
        alt={`Imagen ilustrativa de ${nombre}`}
        width="900"
        height="600"
        loading="lazy"
        decoding="async"
      />
      <div className="tarjeta-emprendimiento__contenido">
        <h3>{nombre}</h3>
        <p className="tarjeta-emprendimiento__ubicacion">
          <strong>Ubicación:</strong> {ubicacion}
        </p>
        <p>
          <strong>Productos:</strong> {productos}
        </p>
        <p className="tarjeta-emprendimiento__precio">
          <strong>Rango de precios:</strong> {precio}
        </p>
        <p className="tarjeta-emprendimiento__contacto">
          <strong>Contacto:</strong> {contacto}
        </p>
        <p className="tarjeta-emprendimiento__sustentabilidad">
          <strong>Sustentabilidad:</strong> {sustentabilidad}
        </p>
      </div>
    </article>
  );
}
