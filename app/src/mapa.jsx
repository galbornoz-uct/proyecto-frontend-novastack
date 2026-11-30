import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import BuscadorUbicacion from "./components/BuscadorUbicacion.jsx";
import "./index.css";
import "./mapa.css";

// El HTML y la aplicación usan exactamente el mismo componente y servicio.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BuscadorUbicacion titulo="Mapa de La Araucanía" />
  </StrictMode>,
);

if (window.parent !== window) {
  const origenPadre = document.referrer ? new URL(document.referrer).origin : window.location.origin;
  const observador = new ResizeObserver(() => {
    window.parent.postMessage({ tipo: "ecoruta:altura-mapa", altura: document.getElementById("root").scrollHeight }, origenPadre);
  });
  observador.observe(document.getElementById("root"));
}
