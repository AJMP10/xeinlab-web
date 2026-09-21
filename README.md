# XeinLab (web)

Sitio público del laboratorio **XeinLab**: portada, catálogo de aplicaciones y fichas de producto.

Stack: **Angular 22** + TypeScript + SCSS.

## Estructura

```
src/app/
  core/          modelos compartidos
  data/          catálogo de productos (sin backend aún)
  layout/        shell, nav overlay, footer
  features/      home, apps, product, about
```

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
