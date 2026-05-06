# Angel Ruiz — Portfolio

Portfolio personal de **Angel Ruiz**, Full-Stack Developer & Data Engineer basado en Tulancingo, México.

## Stack

- **Next.js 14** — App Router, TypeScript
- **Tailwind CSS** — diseño light mode, fondo cálido `#FAFAF8`, acento ámbar `#D97706`
- **Framer Motion** — animaciones con `whileInView` y variantes reutilizables
- **Recharts** — visualización de skills con RadarChart
- **React Hook Form + Zod** — validación del formulario de contacto
- **Resend** — envío de emails desde `/api/contact`
- **Fuentes** — Syne (headings) + Plus Jakarta Sans (body)

## Secciones

| # | Sección | Descripción |
|---|---------|-------------|
| 01 | Hero | Nombre tipográfico gigante, stats, CTAs y redes sociales |
| 02 | Projects | 6 proyectos con featured project + grid creativo |
| 03 | Skills | RadarChart + barras animadas por categoría |
| 04 | Experience | Timeline vertical con 4 experiencias |
| 05 | Terminal | Shell interactivo con comandos reales |
| 06 | Contact | Formulario con validación + links de contacto |

## Efectos visuales

- **Aurora CSS** — 4 blobs con `radial-gradient` y animaciones keyframe, sin interacción con mouse
- **Custom cursor** — punto ámbar + anillo con retraso elástico + estela suave de 26 puntos

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Variables de entorno (opcional, solo para el formulario de contacto)
cp .env.example .env.local
# Editar .env.local con tu RESEND_API_KEY y CONTACT_EMAIL

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

## Variables de entorno

```env
RESEND_API_KEY=re_xxxxxxxxxxxx   # API key de resend.com
CONTACT_EMAIL=tu@email.com       # Email donde recibes los mensajes
```

Sin `RESEND_API_KEY`, el formulario funciona visualmente pero los mensajes solo se loguean en consola.

## Deploy

El proyecto está desplegado en **Vercel**. Cada `git push` a `master` redespliega automáticamente.

## Contenido

Todo el contenido del portfolio (proyectos, experiencia, skills, textos del terminal) se gestiona desde un solo archivo:

```
config/site.ts
```

No hay base de datos ni CMS — editar ese archivo es suficiente para actualizar cualquier dato visible.
