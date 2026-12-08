import ClimaCiudades from "../components/ClimaCiudades.jsx";
import "../../../css/clima-pagina.css";

export default function Clima() {
  return <div className="pagina-clima">
    <section className="clima-presentacion"><h1>Clima en La Araucanía</h1>
      <p>Consulta las condiciones climáticas de tu destino antes de salir.</p></section>
    <div className="clima-contenido"><ClimaCiudades /></div>
  </div>;
}
