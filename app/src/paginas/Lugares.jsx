import { useEffect, useRef, useState } from "react";
import { lugares, distanciaKm } from "../datos/lugares.js";
import TarjetaLugar from "../components/TarjetaLugar.jsx";
import "./Lugares.css";

export default function Lugares() {
  const [origen, setOrigen] = useState(null);
  const [consultando, setConsultando] = useState(false);
  const [estado, setEstado] = useState("Presiona el botón para conocer la distancia desde tu ubicación a estos lugares.");
  const vigente = useRef(false);
  const pendiente = useRef(false);
  useEffect(() => { vigente.current = true; return () => { vigente.current = false; }; }, []);

  function localizar() {
    if (pendiente.current) return;
    if (!navigator.geolocation) { setEstado("Tu navegador no permite obtener la ubicación."); return; }
    pendiente.current = true;
    setConsultando(true);
    setEstado("Obteniendo tu ubicación…");
    navigator.geolocation.getCurrentPosition((posicion) => {
      if (!vigente.current) return;
      const { latitude, longitude } = posicion.coords;
      if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
        setOrigen({ latitud: latitude, longitud: longitude });
        setEstado("Lugares ordenados por distancia desde tu ubicación. Las distancias son en línea recta.");
      } else setEstado("No se pudo obtener una ubicación válida. Inténtalo nuevamente.");
      pendiente.current = false; setConsultando(false);
    }, (error) => {
      if (!vigente.current) return;
      setEstado(error.code === 1 ? "No autorizaste el acceso a tu ubicación. Puedes seguir consultando los lugares."
        : "No se pudo obtener tu ubicación. Inténtalo nuevamente.");
      pendiente.current = false; setConsultando(false);
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 });
  }

  const fichas = lugares.map((lugar) => ({ lugar, distancia: origen ? distanciaKm(origen, lugar) : undefined }));
  if (origen) fichas.sort((a, b) => a.distancia - b.distancia);

  return (
    <div className="vista-lugares">
      <section className="seccion-lugares-bonita" aria-labelledby="titulo-lugares">
        <h1 id="titulo-lugares">Lugares de interés en Temuco</h1>
        <p id="estado-ubicacion" role="status" aria-live="polite">{estado}</p>
        <button type="button" id="btn-ubicacion" onClick={localizar} disabled={consultando}>Usar mi ubicación</button>
        <ul className="grid-tarjetas">{fichas.map(({ lugar, distancia }) => <TarjetaLugar key={lugar.id} lugar={lugar} distancia={distancia} />)}</ul>
      </section>
    </div>
  );
}
