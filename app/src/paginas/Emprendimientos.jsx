import { Link } from "react-router";
import TarjetaEmprendimiento from "../components/TarjetaEmprendimiento.jsx";
import "./Emprendimientos.css";

const imagen = (ruta) => `${import.meta.env.BASE_URL}img/${ruta}`;

const emprendimientos = [
  {
    id: "raices-del-nielol",
    nombre: "Raíces del Ñielol",
    imagen: imagen("emprendimientos/raices-del-nielol.png"),
    ubicacion: "Temuco, La Araucanía",
    productos: "Tejidos de lana, artesanías de madera y recuerdos.",
    precio: "$5.000 a $25.000 CLP",
    contacto: "Por definir",
    sustentabilidad:
      "No verificada. El HTML original indicaba «Sí» como dato ficticio; no es una afirmación comprobada.",
  },
  {
    id: "gastronomia",
    nombre: "Sabores del Volcán",
    imagen: imagen("emprendimientos/sabores-del-volcan.png"),
    ubicacion: "Pucón, La Araucanía",
    productos: "Mermeladas, miel, chocolates y alimentos artesanales.",
    precio: "$3.000 a $15.000 CLP",
    contacto: "Por definir",
    sustentabilidad: "Sin información verificada.",
  },
];

export default function Emprendimientos() {
  return (
    <div className="pagina-emprendimientos">
      <section className="emprendimientos-hero" aria-labelledby="titulo-emprendimientos">
        <img
          src={imagen("emprendimientos/banner-emprendimientos.png")}
          alt="Paisaje de La Araucanía"
          className="emprendimientos-hero__imagen"
        />
        <div className="emprendimientos-hero__contenido">
          <h1 id="titulo-emprendimientos">Emprendimientos locales</h1>
          <p>
            Descubre emprendimientos de La Araucanía, conoce sus productos y
            apoya el comercio local.
          </p>
        </div>
      </section>

      <section className="emprendimientos-seccion" aria-labelledby="titulo-disponibles">
        <h2 id="titulo-disponibles">Emprendimientos disponibles</h2>
        <p className="emprendimientos-seccion__nota" role="note">
          Fichas de ejemplo: los nombres, precios, ubicaciones y datos de
          sustentabilidad están pendientes de verificación. Confirma la
          información antes de tomar una decisión.
        </p>
        <div className="emprendimientos-grid">
          {emprendimientos.map((emprendimiento) => (
            <TarjetaEmprendimiento key={emprendimiento.id} {...emprendimiento} />
          ))}
        </div>
        <p className="emprendimientos-seccion__enlace">
          <Link to="/gastronomia">
            Ver restaurantes y cafeterías de La Araucanía
          </Link>
        </p>
      </section>

      <section className="emprendimientos-mapa" aria-labelledby="titulo-mapa-emprendimientos">
        <img
          className="emprendimientos-mapa__imagen"
          src={imagen("emprendimientos/ubicacion-emprendimientos.png")}
          alt="Paisaje de La Araucanía"
          loading="lazy"
          decoding="async"
        />
        <h2 id="titulo-mapa-emprendimientos">Ubicación de los emprendimientos</h2>
        <p>
          Explora las diferentes zonas de La Araucanía donde se encuentran los
          emprendimientos locales.
        </p>
        <Link
          className="emprendimientos-mapa__enlace"
          to="/"
          state={{ scrollTo: "mapa" }}
        >
          Abrir el mapa funcional de EcoRuta
        </Link>
      </section>
    </div>
  );
}
