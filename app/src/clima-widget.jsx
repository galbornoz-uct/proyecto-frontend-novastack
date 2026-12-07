import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ClimaCiudades from "./components/ClimaCiudades.jsx";
import "./index.css";
import "./clima-widget.css";

createRoot(document.getElementById("root")).render(<StrictMode><ClimaCiudades /></StrictMode>);
if (window.parent !== window) {
  const origen = document.referrer ? new URL(document.referrer).origin : window.location.origin;
  const observador = new ResizeObserver(() => window.parent.postMessage({ tipo: "ecoruta:altura-clima", altura: document.getElementById("root").scrollHeight }, origen));
  observador.observe(document.getElementById("root"));
}
