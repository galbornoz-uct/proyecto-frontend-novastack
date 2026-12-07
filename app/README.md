# EcoRuta Temuco — ejecución local

Desde esta carpeta (`app`), instala las dependencias con `npm ci` y ejecuta
`npm run api` y `npm run dev` en terminales separadas. La API escucha en
`http://localhost:3001`.

## Configuración de la API

Se utiliza `json-server` 0.17.4. Su CLI carga automáticamente
`json-server.json` desde el directorio de ejecución; el comando oficial sigue
siendo `json-server --watch db.json --port 3001` (`npm run api`).

La opción `foreignKeySuffix: "__sin_relaciones__"` evita que el servidor
interprete los campos `rutaId` como relaciones automáticas. Con el sufijo
predeterminado `Id`, cualquier DELETE revisa las referencias de toda la base
y falla en `lodash-id` al encontrar la sugerencia válida con `rutaId: null`.
La configuración permite borrar reseñas sin alterar ese dato ni el contrato.

Los filtros explícitos como `GET /resenas?rutaId=1` siguen funcionando.
Las relaciones automáticas basadas en `rutaId` (rutas anidadas, `_expand`,
`_embed` y borrado de dependientes) quedan desactivadas. La interfaz actual
utiliza endpoints directos y filtros explícitos.

Para comprobar POST y DELETE, utiliza una copia temporal de `db.json`,
`package.json` y `json-server.json`, con el ejecutable instalado disponible
en `PATH`. Nunca realices pruebas destructivas sobre la base original.
Comprueba la persistencia en el archivo temporal antes de detener la API y
vuelve a consultar después de reiniciarla.

## Plantilla React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Diseño de Inicio y sitio HTML

La portada React conserva el banner, la distribución de eventos–mapa–clima y
los accesos de explorar/servicios del `index.html` principal. La navegación
reutiliza `css/navegacion.css`, con menú móvil, cierre con Escape y controles
accesibles. El banner permite buscar contenido del sitio y seguir sus enlaces.
El mapa utiliza el buscador Nominatim/Leaflet existente y el clima consulta
Open-Meteo; rutas, reseñas y sugerencias conservan su integración con la API propia.

En desarrollo, los enlaces a las páginas HTML abren el sitio publicado. En
producción utilizan la ruta del proyecto en GitHub Pages. El aviso de publicación
y las limitaciones de la API propia siguen aplicando. `npm run build` actualiza
`aplicacion/` con el diseño React; la portada HTML conserva su contenido estático.

## Entrega de Lugares, Explorar y Eventos

Las páginas exportan por defecto `Lugares`, `Explorar` y `Eventos` desde
`src/paginas/`. Están preparadas para `/lugares`, `/explorar` y `/eventos`.
La integración de las tres rutas en `App.jsx`, menú y buscador corresponde al
encargo de integración de Carlos; esta entrega no modifica esos archivos.
Los enlaces a Clima y Servicios conservan temporalmente el HTML publicado
hasta disponer de sus vistas React. El enlace de Emprendimientos espera la
ruta `/emprendimientos` de la integración del PR #64.

Lugares conserva las cuatro fichas, imágenes y coordenadas del HTML. Cada ficha
consulta Open-Meteo con su propio `useEffect`, carga, error, validación de la
respuesta, cancelación y tiempo límite de 15 segundos. La geolocalización se
solicita únicamente al pulsar «Usar mi ubicación»; las distancias son en línea
recta y la posición no se guarda ni se envía a Open-Meteo. Las consultas de clima
utilizan las coordenadas públicas de cada lugar.

`Explorar` conserva los identificadores de sus secciones. Sus accesos internos
usan `state.scrollTo` para desplazarse sin confundir las anclas con las rutas de
HashRouter. Inicio ya interpreta `state.scrollTo: "mapa"` para el acceso al mapa.
`datos/eventos.js` comparte la agenda entre Inicio y Eventos. Las ediciones de
octubre/noviembre de 2026 se identifican como finalizadas; el trekking conserva
su fecha y datos oficiales pendientes. No se inventan convocatorias ni rutas.

Se verificaron las tres vistas mediante rutas temporales retiradas antes del
commit: escritorio y 375 px sin desbordamiento horizontal, imágenes locales,
enlaces identificables, foco con Tab y desplazamiento de secciones. Con datos
simulados se probaron orden por cercanía, permiso denegado, geolocalización no
disponible/agotada y error meteorológico total y en una ficha sin ocultar las
otras. También se comprobó la respuesta real de Open-Meteo en las cuatro fichas.
Lint conserva dos advertencias anteriores y no presenta errores. El build de
prueba usó una carpeta temporal; `aplicacion/` se generará al integrar la entrega.
