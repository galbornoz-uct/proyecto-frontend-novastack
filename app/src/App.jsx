import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";

import Encabezado from "./components/Encabezado.jsx";
import PiePagina from "./components/PiePagina.jsx";
import AvisoPublicacion from "./components/AvisoPublicacion.jsx";

import Inicio from "./paginas/Inicio.jsx";
import Rutas from "./paginas/Rutas.jsx";
import DetalleRuta from "./paginas/DetalleRuta.jsx";
import NoEncontrada from "./paginas/NoEncontrada.jsx";
import ProponerRuta from "./paginas/ProponerRuta.jsx";
import Lugares from "./paginas/Lugares.jsx";
import Explorar from "./paginas/Explorar.jsx";
import Eventos from "./paginas/Eventos.jsx";
import Guias from "./paginas/Guias.jsx";
import Servicios from "./paginas/Servicios.jsx";
import Emprendimientos from "./paginas/Emprendimientos.jsx";
import Gastronomia from "./paginas/Gastronomia.jsx";
import Clima from "./paginas/Clima.jsx";

function DesplazarAlInicio() {
  const { pathname, hash, state, key } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let id = state?.scrollTo;
      if (hash) {
        try { id = decodeURIComponent(hash.slice(1)); }
        catch { id = hash.slice(1); }
      }
      const destino = id ? document.getElementById(id) : null;
      if (destino) {
        destino.focus({ preventScroll: true });
        const encabezado = document.querySelector(".navegacion-principal");
        const margen = (encabezado?.getBoundingClientRect().height ?? 0) + 12;
        window.scrollTo({ top: window.scrollY + destino.getBoundingClientRect().top - margen, behavior: "instant" });
      } else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, state, key]);

  return null;
}

function App() {
  return (
    <>
      <Encabezado/>

      <main>
        <AvisoPublicacion />
        <DesplazarAlInicio />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/rutas" element={<Rutas />} />
          <Route path="/rutas/:id" element={<DetalleRuta />} />
          <Route path="/proponer-ruta" element={<ProponerRuta />} />
          <Route path="/lugares" element={<Lugares />} />
          <Route path="/explorar" element={<Explorar />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/guias" element={<Guias />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/emprendimientos" element={<Emprendimientos />} />
          <Route path="/gastronomia" element={<Gastronomia />} />
          <Route path="/clima" element={<Clima />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>

      <PiePagina />
    </>
  );
}

export default App;
