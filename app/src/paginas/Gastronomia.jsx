import TarjetaGastronomia from "../components/TarjetaGastronomia.jsx";
import "./Gastronomia.css";

const imagen = (ruta) => `${import.meta.env.BASE_URL}img/${ruta}`;

const locales = [
  {
    id: "restaurant-la-caleta",
    tipo: "Restaurante",
    nombre: "Restaurant La Caleta",
    imagen: imagen("gastronomia/lacaleta.jpg"),
    alt: "Fachada de Restaurant La Caleta al atardecer, con el letrero del local.",
    descripcion:
      "Restaurante en el Barrio Dreves, ubicado sobre la Avenida San Martín en Temuco.",
    ubicacion: "Av. San Martín 0204, Barrio Dreves, Temuco.",
    enlace: "https://www.openstreetmap.org/node/8586924489",
  },
  {
    id: "restaurant-don-pedro",
    tipo: "Restaurante",
    nombre: "Restaurant Don Pedro",
    imagen: imagen("gastronomia/donpedro.jpg"),
    alt: "Fachada de Restaurant Don Pedro de noche, con el letrero Carnes Don Pedro y vehículos en la calle.",
    descripcion:
      "Restaurante ubicado en San Guillermo 905, en el Barrio Dreves de Temuco.",
    ubicacion: "San Guillermo 905, Barrio Dreves, Temuco.",
    enlace: "https://www.openstreetmap.org/node/14178799851",
  },
  {
    id: "restaurant-a-la-antigua",
    tipo: "Restaurante",
    nombre: "Restaurant A La Antigua",
    imagen: imagen("gastronomia/alantigua.jpg"),
    alt: "Fachada de Restaurant A La Antigua y su letrero sobre una calle de Temuco.",
    descripcion:
      "Restaurante ubicado en General Mackenna 825, en el centro de Temuco.",
    ubicacion: "General Mackenna 825, Centro, Temuco.",
    enlace: "https://www.openstreetmap.org/node/14170727473",
  },
  {
    id: "cafeteria-marriet",
    tipo: "Cafetería",
    nombre: "Cafetería Marriet",
    imagen: imagen("gastronomia/marriet.webp"),
    alt: "Interior de la cafetería Marriet, con mesas, mostrador y revestimientos de madera.",
    descripcion:
      "Cafetería en el segundo nivel del Portal Temuco, sobre la Avenida Alemania.",
    ubicacion: "Av. Alemania 0671, Portal Temuco, nivel 2.",
    enlace: "https://www.openstreetmap.org/node/474049862",
  },
  {
    id: "cafeteria-austral",
    tipo: "Cafetería",
    nombre: "Cafetería Austral",
    imagen: imagen("gastronomia/austral.jpg"),
    alt: "Fachada de Café Austral con terraza y sombrillas en la vereda.",
    descripcion:
      "Cafetería ubicada en Manuel Bulnes 699, local 105, en Temuco.",
    ubicacion: "Manuel Bulnes 699, local 105, Temuco.",
    enlace: "https://www.openstreetmap.org/node/4427835791",
  },
];

export default function Gastronomia() {
  return (
    <div className="pagina-gastronomia">
      <section className="gastronomia-hero" aria-labelledby="titulo-gastronomia">
        <img
          src={imagen("emprendimientos/banner-emprendimientos.png")}
          alt="Paisaje de La Araucanía"
          className="gastronomia-hero__imagen"
        />
        <div className="gastronomia-hero__contenido">
          <p className="gastronomia-hero__etiqueta">Sabores de La Araucanía</p>
          <h1 id="titulo-gastronomia">Restaurantes y cafeterías</h1>
          <p>
            Descubre restaurantes y cafeterías de Temuco, revisa dónde están y
            elige una parada para tu próxima salida.
          </p>
        </div>
      </section>

      <section className="gastronomia-catalogo" aria-labelledby="titulo-locales">
        <div className="gastronomia-catalogo__cabecera">
          <p className="gastronomia-catalogo__etiqueta">Planifica tu salida</p>
          <h2 id="titulo-locales">Lugares para disfrutar</h2>
          <p>
            Consulta locales registrados en la ciudad, su dirección y su
            ubicación en el mapa.
          </p>
        </div>

        <aside className="gastronomia-aviso" aria-label="Estado de la información">
          Las direcciones publicadas están pendientes de verificación en las
          fichas enlazadas de OpenStreetMap. Las imágenes se cargan desde los
          archivos locales del sitio. Confirma horarios y disponibilidad antes
          de visitarlos.
        </aside>

        <div className="gastronomia-grid">
          {locales.map((local) => (
            <TarjetaGastronomia key={local.id} {...local} />
          ))}
        </div>

        <p className="gastronomia-atribucion">
          Datos de ubicación: {" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © colaboradores de OpenStreetMap
          </a>
          , disponibles bajo la licencia ODbL. Consulta cada ficha enlazada
          para revisar sus datos más recientes.
        </p>
      </section>
    </div>
  );
}
