# 4vGymAPP

Aplicación web de gestión para 4V GYM, desarrollada con Angular. Incluye una agenda para consultar y administrar actividades y una sección para buscar, crear, editar y eliminar monitores. La interfaz utiliza una paleta morada y se conecta a una MockAPI local.

## Diseño atómico

La interfaz se compone por niveles, desde elementos reutilizables hasta páginas:

- **Átomos:** `shared/icon` contiene el icono SVG reutilizable.
- **Moléculas:** `shared/icon-button` combina un botón con un icono. En Actividades, `activity-card` y `activity-day-navigation` agrupan controles relacionados; en Monitores, `monitor-search`, `monitor-page-heading` y `monitor-card` cumplen ese papel.
- **Organismos:** `shared/header` forma la cabecera común. `activity-time-block`, `activity-form-dialog` y `monitor-form-dialog` agrupan elementos y flujos completos de sus páginas.
- **Páginas:** `activities-page` y `monitors-page` componen estos elementos y coordinan la interacción con los servicios.

Los componentes Angular usan entradas y salidas para comunicarse. Las páginas gestionan los datos y las operaciones de la MockAPI; los componentes reutilizables se ocupan de presentar partes concretas de la interfaz.

## Requisitos

- Node.js y npm.
- Dependencias instaladas desde la carpeta `4vGymAPP`:

```bash
npm install
```

## Iniciar la aplicación

La MockAPI y Angular se inician por separado, cada uno en su propia terminal desde la carpeta `4vGymAPP`.

**Terminal 1 — MockAPI:**

```bash
npm run mock-api
```

La API estará disponible en `http://localhost:3000`.

**Terminal 2 — Angular:**

```bash
npm start
```

Abre `http://localhost:4200`. Mantén las dos terminales abiertas mientras utilizas la aplicación; si la MockAPI no está ejecutándose, las solicitudes de actividades y monitores fallarán.

## MockAPI

La API está implementada con Express y utiliza los datos de `mock-api/mock-data/`. Los cambios realizados desde la aplicación se guardan en esos archivos.

| Recurso | Endpoints |
| --- | --- |
| Monitores | `GET`, `POST /api/monitors`; `PUT`, `DELETE /api/monitors/:id` |
| Tipos de actividad | `GET /api/activity-types` |
| Actividades | `GET`, `POST /api/activities`; `PUT`, `DELETE /api/activities/:id` |

## Comprobaciones

```bash
npm test
npm run build
```
