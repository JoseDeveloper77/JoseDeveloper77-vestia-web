# Frontend — reglas para Claude Code

Lee primero `../CLAUDE.md`. Stack: React 18, Vite, TS estricto, Tailwind, TanStack Query.

- Organización por funcionalidad en `src/features/<nombre>`; lo común en `src/shared`.
- Todo el texto visible en español. Look base: `design/ux-ui-base/README.md` (tokens en `src/styles/tokens.css`). Los colores oscuros (ink/panel/copper) son del boceto provisional y se retiran al portar las pantallas.
- Las peticiones pasan por `shared/api/client.ts`. Ningún secreto de proveedor en el frontend: `VITE_*` llega al navegador.
- Fotos de personas: solo con consentimiento, nunca en el repo.
- Antes de dar una tarea por hecha: `pnpm typecheck && pnpm lint && pnpm test`.
