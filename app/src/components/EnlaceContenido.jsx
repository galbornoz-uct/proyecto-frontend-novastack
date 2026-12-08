import { Link, useLocation } from "react-router";
import { destinoReact } from "../componentesNavegacion.js";
import { enlaceSitio } from "../enlacesSitio.js";

export default function EnlaceContenido({ href, children, ...props }) {
  const { pathname } = useLocation();
  const destino = destinoReact(href, pathname);
  return destino ? <Link to={destino} {...props}>{children}</Link>
    : <a href={href.startsWith("pages/") ? enlaceSitio(href) : href} {...props}>{children}</a>;
}
