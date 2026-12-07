
import "./TarjetaEventos.css";
import EnlaceContenido from "./EnlaceContenido.jsx";

export default function TarjetaEventos({ titulo, eventos = [] }) {
  const listaEventos = Array.isArray(eventos) ? eventos : [];

  return (
    <article className="tarjeta-eventos" aria-label={titulo}>
      <h2>{titulo}</h2>

      {listaEventos.length > 0 ? (
        <ul className="tarjeta-eventos__lista">
          {listaEventos.map((evento) => (
            <li key={evento.id}>
              <h3>{evento.nombre}</h3>

              {evento.informacion && (
                <p>
                  {evento.enlace ? (
                    <EnlaceContenido href={evento.enlace}>
                      {evento.informacion}
                    </EnlaceContenido>
                  ) : (
                    evento.informacion
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="tarjeta-eventos__vacio">
          No hay eventos disponibles.
        </p>
      )}

      <EnlaceContenido
        className="tarjeta-eventos__ver-todos"
        href="pages/eventos.html"
      >
        Ver todos los eventos
      </EnlaceContenido>
    </article>
  );
}
