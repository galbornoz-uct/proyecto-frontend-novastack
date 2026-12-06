import ClimaLugar from "./ClimaLugar.jsx";

export default function TarjetaLugar({ lugar, distancia }) {
  return (
    <li className="tarjeta" id={lugar.id}>
      <div className="imagen-contenedor">
        <img src={`${import.meta.env.BASE_URL}img/lugares/${lugar.imagen}`} alt={lugar.alt} loading="lazy" width="900" height="600" />
        <span className={`etiqueta ${lugar.clase}`}>{lugar.categoria}</span>
      </div>
      <h2>{lugar.nombre}</h2>
      <p className="distancia">{distancia === undefined ? "Distancia por calcular" : `${distancia.toFixed(1)} km aproximadamente (línea recta)`}</p>
      <p>{lugar.descripcion}</p>
      <ClimaLugar lugar={lugar} />
    </li>
  );
}
