# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Dev server (Next.js, auto-selects port if 3000 busy)
npm run build    # Production build + type check
npm start        # Start production server
npm run lint     # ESLint
```

No hay tests configurados.

## Stack

- **Next.js 14** App Router, TypeScript, alias `@/*` → raíz del proyecto
- **Tailwind CSS** — tema light, fondo cálido `#FAFAF8`, sin dark mode activo
- **Framer Motion** — animaciones declarativas con variantes reutilizables
- **React Hook Form + Zod** — formulario de contacto con validación
- **Resend** — envío de emails desde `/api/contact`
- **next-themes** — `defaultTheme="light"`, `enableSystem={false}` (no dark mode)
- **Fuentes** (via `next/font/google`): Syne (`--font-syne`, headings), Plus Jakarta Sans (`--font-jakarta`, body), JetBrains Mono (`--font-jetbrains`, code)

## Arquitectura

**Página única:** `app/page.tsx` compone las secciones en orden: Hero → Projects → Skills → Experience → Terminal → Contact. El componente `AuroraEffect` se importa con `dynamic(..., { ssr: false })` por ser canvas client-only.

**Fuente única de verdad para contenido:** `config/site.ts` exporta `siteConfig` con todos los datos del portfolio (info personal, proyectos, experiencia, textos del terminal). Las secciones leen de aquí; no hay base de datos ni CMS. Para actualizar cualquier contenido visible, editar solo este archivo.

**Tipografía:** Los elementos `h1`, `h2`, `h3` reciben Syne automáticamente via CSS en `globals.css`. Para texto display fuera de esos tags usar la clase `.font-display`. El `section-label` usa color ámbar `#D97706` como acento principal del diseño.

**Animaciones:** `lib/animations.ts` exporta variantes de Framer Motion (`fadeInUp`, `fadeInLeft`, `fadeInRight`, `staggerContainer`, `scaleIn`, etc.) y `viewportOptions` (`once: true, margin: '-80px'`). Las secciones los usan con el patrón `whileInView` + `viewport={viewportOptions}`.

**Efecto de fondo:** `components/AuroraEffect.tsx` es una red de partículas canvas con ~100 nodos flotantes conectados por líneas cuando se acercan. El cursor actúa como nodo adicional que los atrae. `position: fixed`, `z-index: 1`, `pointer-events-none`.

**Estilos:** Las clases utilitarias clave están en `globals.css`:
- `.section-padding` — padding de sección estándar
- `.card-lift` — hover con elevación (translateY + shadow)
- `.section-label` — etiqueta de sección en ámbar, tipografía Jakarta Sans
- `.font-display` — fuerza fuente Syne en cualquier elemento
- `.type-cursor` — cursor parpadeante para el Terminal

**API de contacto:** `app/api/contact/route.ts` tiene rate limiting en memoria (3 req/min por IP), validación Zod y envío Resend. Sin `RESEND_API_KEY` válida, en dev solo loguea a consola. Variables requeridas: `RESEND_API_KEY`, `CONTACT_EMAIL` (ver `.env.example`).

**Hooks:**
- `useScrollProgress` — porcentaje de scroll, usado por `ScrollProgress` (barra fija z-[100])
- `useMousePosition` — posición del cursor (disponible pero no usado actualmente)

## Notas de diseño

- El portfolio es **solo light mode**. No agregar lógica de dark mode; `ThemeProvider` tiene `enableSystem={false}`.
- Los `h1`/`h2`/`h3` **siempre usan Syne** por la regla CSS en `globals.css` — no sobreescribir con `font-sans` en headings.
- Al agregar una sección nueva, añadirla al array en `config/site.ts` si tiene datos, crear el componente en `components/sections/`, e importarlo en `app/page.tsx`.
- Los proyectos y experiencias se muestran en el orden exacto de `siteConfig.projects` / `siteConfig.experience`. El primer proyecto recibe tratamiento de "Featured Project" en la sección Projects.
