# player

Scaffolded by `aio new` (AIO-KIT) — Vite + TypeScript, @aio-ui 0.3.4.

- Mode: single page
- Theme preset: chocolaris (light)
- Components: header, accordion, tab, form, input

## Run

```sh
npm install
npm run dev
```

Build: `npm run build` (type-checks with `tsc --noEmit` then `vite build`).

## Wiring

| File             | Role                                                          |
| ---------------- | ------------------------------------------------------------- |
| `src/main.ts`    | `AioApp` wiring: registry, router, renderer, storage, theme   |
| `src/registry.ts`| component registrations (`ComponentRegistry.register`)        |
| `src/assets.ts`  | Vite loader map for the registered components                 |
| `src/pages.ts`   | `source.pages` — route → content tree                        |
| `src/theme.css`  | `--app-*` tokens generated from the preset                   |
| `src/style.css`  | starter layout rules                                          |
| `src/router.ts`   | single-page router filler (`@aio-ui/router` is not installed) |

Every `@aio-ui/*` dependency in `package.json` points at the release tarball for
`v0.3.4` on GitHub.
