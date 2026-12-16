# عم آدم (3amadam) — Angular storefront (UI only)

Arabic RTL e-commerce front-end for عم آدم restaurant. Mock data layer today; swap repositories for HTTP later.

## Commands

```bash
npm start          # ng serve
npm run build      # production build
npm run lint       # ESLint
npm test           # unit tests
```

## Branch workflow

- `dev` — active development
- `main` — publishable baseline

## Path aliases

| Alias | Path |
|-------|------|
| `@core/*` | `src/app/core/*` |
| `@shared/*` | `src/app/shared/*` |
| `@features/*` | `src/app/features/*` |
| `@layout/*` | `src/app/layout/*` |
| `@env/*` | `src/environments/*` |
| `@assets/*` | `src/assets/*` |

## Conventions

- Standalone components, `OnPush`, signals for state, `inject()` for DI
- Arabic UI strings live in `core/constants/ui-text.ar.ts`
- Design tokens in `src/styles/tokens/*` — component SCSS uses `var(--…)` only
- Logical CSS properties (`margin-inline-start`, etc.)
- Features do not import from other features

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/menu` | Full menu with search & categories |
| `/cart` | Cart |
| `/checkout` | Checkout (mock order) |
| `/order-success` | Confirmation |
| `/contact` | Contact & branch info |
| `/style-guide` | Dev-only design system (hidden in production build) |

## Backend later

Swap `MENU_REPOSITORY` / `ORDER_REPOSITORY` in `app.config.ts` for HTTP implementations; UI and services stay unchanged.

## Phases (implemented on `dev`)

0. Setup & tokens  
1. Core domain & menu data (transcribed from menu WebPs)  
2. Shared UI, layout, SVG decor  
3. Feature pages & order flow  
4. Polish, a11y hooks, SEO, tests  