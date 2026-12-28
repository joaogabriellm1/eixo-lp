# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start development server on localhost:3000
npm run build    # production build
npm run lint     # run ESLint
```

There are no tests in this project.

## Stack

- **Next.js 16** (Pages Router) with React 19 and TypeScript strict mode
- **Chakra UI v3** (`@chakra-ui/react@^3`) — wraps the app in `_app.tsx` via `<ChakraProvider value={defaultSystem}>`. This is a major breaking version; its API differs significantly from v2.
- **React Compiler** enabled (`reactCompiler: true` in `next.config.ts`) — do not manually memoize with `useMemo`/`useCallback` unless strictly necessary.
- **Poppins** (Google Font) loaded via `next/font/google` in `_app.tsx`; applied as a CSS class on the root `<main>`.
- **react-icons** for all icons; no custom SVGs.

## Path alias

`@/*` maps to `./src/*` (configured in `tsconfig.json`).

## Architecture

Single-page marketing site. All content is on `/` (`src/pages/index.tsx`). The page assembles six section components in order:

```
Portal → Steps → About → Methodology → FAQ → CTABanner
```

`Header` and `Footer` are rendered globally in `_app.tsx`, outside `<Component>`.

**Component layout:**
```
src/components/
  Layout/
    Header/      # sticky nav with mobile hamburger, active-link tracking
    Footer/      # 4-column layout: logo+desc, nav, contact, embedded Google Map
    CTABanner/   # gold (#AD9160) full-width CTA, links to WhatsApp
  Home/
    Portal/      # "É do Bem" hero section with benefits grid
    Steps/       # 5-step onboarding flow, dual layout (desktop horizontal / mobile vertical)
    About/       # image+text with decorative blue block, WhatsApp CTA
    Methodology/ # mirrored layout of About
    FAQ/         # accordion items, 2-column grid on desktop
```

## Design tokens (hardcoded colors)

| Token    | Hex       | Usage                        |
|----------|-----------|------------------------------|
| Navy     | `#2A3F5F` | Primary text, backgrounds    |
| Gold     | `#AD9160` | Accents, CTAs, highlights    |
| Light bg | `#ECECEC` | Section backgrounds          |

Responsive breakpoints follow Chakra UI's default scale. Use `base` for mobile and `lg` for desktop throughout — all existing components use this convention.

## Images

Static images live in `/public/`. Currently used: `logom.png`, `logo-branca.png`, `notbook-celular.png`, `sobre.png`, `metodologia.png`. All rendered with `next/image`.
