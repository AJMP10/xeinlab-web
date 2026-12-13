# XeinLab (web)

Sitio público del laboratorio **XeinLab**: portada, catálogo de aplicaciones, fichas de producto y feedback.

Stack: **Angular 22** + TypeScript + SCSS.

## Estructura

```
src/app/
  core/          modelos y config (Formspree)
  data/          catálogo de productos (sin backend aún)
  layout/        shell, nav overlay, footer
  features/      home, apps, product, about, feedback
```

## Feedback (`/feedback`)

Formulario de reportes (juego + descripción) vía **Formspree** — sin backend propio.

1. Crea una cuenta en [formspree.io](https://formspree.io) → New Form.
2. Copia el ID del formulario (aparece en la URL `https://formspree.io/f/XXXX`).
3. En `src/app/core/config.ts`, sustituye `YOUR_FORM_ID` por ese ID.
4. Despliega de nuevo. Los envíos llegan al email de la cuenta Formspree.

Producto actual en catálogo: **Crisol** (app de escritorio de mods / Randomlocke).

## Descargas (Crisol)

Sin backend por ahora: los instaladores viven en `public/downloads/crisol/` y se sirven como estáticos.

Cuando el volumen crezca, el siguiente paso natural es **GitHub Releases** (o un CDN) y dejar en `products.ts` solo las URLs.

```powershell
npm start
```

Prueba las descargas en `http://localhost:4200/apps/crisol#downloads`.

## Build

```powershell
npm run build
```

Salida en `dist/`.

## Control de versiones

Repositorio: https://github.com/AJMP10/xeinlab-web

Sin backend ni base de datos en v1: el contenido vive en `src/app/data/`.

## Actualizaciones de Crisol

El manifiesto `public/downloads/crisol/latest.json` indica la versión publicada.
Crisol lo consulta al arrancar y, si hay una más nueva, muestra un aviso con el enlace
al instalador (NSIS/DMG actualiza encima; no hace falta desinstalar).

Al publicar una versión nueva: sube los instaladores, actualiza `products.ts` **y**
`latest.json` (campo `version` y URLs).