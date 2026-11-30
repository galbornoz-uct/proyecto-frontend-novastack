const ORIGEN = "https://galbornoz-uct.github.io";
const PROYECTO = "/proyecto-frontend-novastack";

export function enlaceSitio(pagina) {
  const ruta = `${PROYECTO}/${pagina}`;
  return import.meta.env.DEV ? `${ORIGEN}${ruta}` : ruta;
}
