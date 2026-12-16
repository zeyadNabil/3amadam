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

## Phases

0. Setup & tokens  
1. Core domain & menu data  
2. Shared UI, layout, decor  
3. Feature pages  
4. Polish, a11y, SEO  