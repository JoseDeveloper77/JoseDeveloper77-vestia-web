# VESTIA — Frontend

React 18 + Vite + TypeScript + Tailwind + TanStack Query. Proyecto independiente del backend (`../backend`).

> **Estado:** base generada sin poder instalar paquetes ni compilar. Primera tarea: `pnpm install`, `pnpm typecheck`, `pnpm test`.

```bash
cp .env.example .env
pnpm install
pnpm dev        # http://localhost:5173/probador  (necesita el backend en VITE_API_URL)
pnpm typecheck && pnpm lint && pnpm test
```

## Qué incluye

- Pantalla **Probador** (`/probador`, UX/UI base en `design/ux-ui-base`): foto de la persona + hasta 3 prendas + instrucción opcional, progreso por estados y resultado con alternar original/resultado.
- Estado `SUBMISSION_UNKNOWN` explicado al usuario (no se reenvía solo).
- Estilo del canvas de diseño: fondo `#0E1013`, paneles `#14181D`, cobre `#E3A66B`, Space Grotesk + Inter.

## Estructura

```
src/app/            providers y rutas
src/shared/api/     cliente HTTP y configuración
src/features/fitting/   types · api · hooks · página · componentes
```

## Pendiente

Galería de fotos del usuario, catálogo, estilista, versión móvil (ver `../docs` y el canvas de diseño), login (CORE-003).
`VITE_LAB_API_KEY` solo para desarrollo local: va al navegador.
