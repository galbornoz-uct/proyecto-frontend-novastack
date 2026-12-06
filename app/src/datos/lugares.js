// Mismas fichas y coordenadas que pages/lugares.html.
export const lugares = [
  { id: "cerro-nielol", nombre: "Cerro Ñielol", imagen: "cerro-nielol.png", alt: "Cerro Ñielol en Temuco", categoria: "Paisaje", clase: "paisaje", latitud: -38.71708, longitud: -72.58328, descripcion: "Monumento natural ubicado en la zona urbana, ideal para senderismo y vista panorámica." },
  { id: "museo-regional", nombre: "Museo Regional de la Araucanía", imagen: "museo-regional-araucania.png", alt: "Museo Regional de La Araucanía", categoria: "Punto de interés", clase: "punto-interes", latitud: -38.73730, longitud: -72.60301, descripcion: "Exhibe el patrimonio cultural y la historia mapuche de la región." },
  { id: "pabellon-araucania", nombre: "Pabellón Araucanía", imagen: "pabellon-araucania.jpg", alt: "Pabellón Araucanía en Temuco", categoria: "Punto de interés", clase: "punto-interes", latitud: -38.72988, longitud: -72.58765, descripcion: "Centro cultural y arquitectónico a los pies del Cerro Ñielol." },
  { id: "conguillio", nombre: "Parque Nacional Conguillío", imagen: "parque-nacional.png", alt: "Parque Nacional Conguillío en La Araucanía", categoria: "Paisaje", clase: "paisaje", latitud: -38.671667, longitud: -71.621944, descripcion: "Parque nacional de La Araucanía, conocido por sus bosques de araucarias, lagunas y paisajes volcánicos." },
];

export function distanciaKm(origen, destino) {
  const rad = (grados) => grados * Math.PI / 180;
  const a = Math.sin(rad(destino.latitud - origen.latitud) / 2) ** 2
    + Math.cos(rad(origen.latitud)) * Math.cos(rad(destino.latitud))
    * Math.sin(rad(destino.longitud - origen.longitud) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
}
