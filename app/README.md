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

## Navegación y clima compartidos

Las vistas Lugares, Explorar, Eventos, Guías, Servicios, Emprendimientos,
Gastronomía y Clima están integradas en App, menú y buscador con HashRouter.
Los enlaces internos permanecen en React y admiten fragmentos de sección.

`ClimaCiudades.jsx` muestra condiciones actuales y pronóstico de tres días
para nueve ciudades. Se usa en Inicio, Clima y la entrada `clima.html` que
incorpora el HTML estático. El clima maneja carga, error, cancelación y reintento.

Para usar el mapa local, deja también activo `node servidor/nominatim.mjs`
y abre exactamente http://localhost:5173/ (origen permitido por CORS).

## Publicación

Configura `.env.production.local` desde `.env.example` con el endpoint público
de Nominatim y ejecuta `npm run lint` y `npm run build`. Vite genera
`../aplicacion/` con `index.html`, `mapa.html` y `clima.html`; `npm run preview`
permite revisar el resultado. La API propia funciona localmente; el aviso de
producción explica esa limitación. No edites a mano los archivos generados.

Consulta el [README general](../README.md) para los tres procesos locales,
las APIs, las URLs publicadas y los criterios de revisión del equipo.
