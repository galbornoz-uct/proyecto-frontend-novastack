// Equivalencias de las páginas HTML con las vistas de HashRouter.
const paginas = {
  "index.html": "/", "lugares.html": "/lugares", "clima.html": "/clima",
  "eventos.html": "/eventos", "explorar.html": "/explorar", "guias.html": "/guias",
  "servicios.html": "/servicios", "emprendimientos.html": "/emprendimientos", "gastronomia.html": "/gastronomia",
};

export function destinoReact(href, actual = "/") {
  if (/^(?:https?:|mailto:|tel:|\/\/)/.test(href)) return null;
  if (href.startsWith("#")) return { pathname: actual, hash: href };
  if (href.includes("aplicacion/#/")) return { pathname: href.split("aplicacion/#")[1] };
  const [ruta, fragmento] = href.split("#");
  const archivo = ruta.split("/").pop();
  const pathname = paginas[archivo] || (ruta.startsWith("/") ? ruta : null);
  return pathname ? { pathname, hash: fragmento ? `#${fragmento}` : "" } : null;
}
