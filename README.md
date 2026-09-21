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

Producto actual en catálogo: **Forge** (antes la app de escritorio “XeinLab”).

## Desarrollo

```powershell
npm install
npm start
```

Abre `http://localhost:4200/`.

## Build

```powershell
npm run build
```

Salida en `dist/`.

## Control de versiones

Repositorio: https://github.com/AJMP10/xeinlab-web

Sin backend ni base de datos en v1: el contenido vive en `src/app/data/`.
