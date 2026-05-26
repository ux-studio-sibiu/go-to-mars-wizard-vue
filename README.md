# go-to-mars-wizard-vue

A multi-step wizard for the Mars Relocation Program. Single-page Nuxt 4 demo with three runtime themes (`default` / `dark` / `mars`) driven by a `?style=` query param.

Extracted from [`vue-playground`](../vue-playground) — only the mars page and the design-system + wizard primitives it depends on travel with it.

## Stack

- **Framework:** Nuxt 4 + Vue 3 (`<script setup>`, Composition API)
- **Wizard shell:** [WizardDialog](app/wizard/components/wizard-dialog.vue) (radix-vue `Dialog`)
- **Step engine:** [shared/wizard/engine.ts](shared/wizard/engine.ts), shared between client and server
- **Forms:** `vee-validate` + `zod` (see [useStepForm.ts](app/wizard/composables/useStepForm.ts))
- **Server validation:** [validate-step.post.ts](server/api/wizard/validate-step.post.ts) (per-step) and [finalize.post.ts](server/api/wizard/finalize.post.ts) (replay-and-validate)
- **Styling:** Tailwind + SCSS modules + locally-vendored shadcn-vue primitives in [app/components/ui](app/components/ui)
- **Tokens:** see [docs/design-system-architecture.md](docs/design-system-architecture.md) and [docs/wizard-architecture.md](docs/wizard-architecture.md)

## Setup

```bash
npm install
npm run dev        # http://localhost:3000/mars
npm run build
npm run preview
npm run tokens:sync   # regenerate SCSS tokens from shadcn.preview.css
```

## Design system (`custom-design-system`)

Visual tokens — colors, radii, theme classes (`.dark`, `.theme-mars`, …) — are not defined in this repo. They live in a separate package, [`custom-design-system`](https://github.com/ux-studio-sibiu/uds), consumed here as a regular npm dependency. The repo also ships a checked-in working copy of that package under [`uds/`](uds/) so you can iterate on tokens without leaving the workspace (think monorepo-lite: two independent repos, one folder).

Two consumption modes are wired as scripts:

| Script | Source of `custom-design-system` | Use when |
| --- | --- | --- |
| `npm run uds:git` | `github:ux-studio-sibiu/uds#main` (remote) | You want the published `main` branch. Run after pushing changes from the `uds/` workspace to GitHub. |
| `npm run uds:local` | `file:./uds` (linked folder) | You're actively editing tokens in [`uds/`](uds/) and want HMR to pick them up. |

Each script flips the `dependencies.custom-design-system` entry in `package.json`, reinstalls, and restarts the dev server. They are mutually exclusive — running one undoes the other.

Supporting scripts:

- `npm run uds:kill` — frees port 3000 (kills any running Nuxt dev server). Runs automatically before `uds:git`.
- `npm run uds:clean` — wipes `node_modules/custom-design-system`, `.nuxt`, and Vite caches. Also runs automatically before `uds:git` so stale compiled CSS doesn't linger.

### Typical workflow

1. Edit tokens in [`uds/src/css/tokens.css`](uds/src/css/tokens.css).
2. `npm run uds:local` — verify changes locally with HMR.
3. Commit + push from inside `uds/` to the [`uds`](https://github.com/ux-studio-sibiu/uds) repo.
4. `npm run uds:git` — pull the published version back in to confirm the consumer sees the same result.

### Notes

- `uds:git` uses `npm install custom-design-system@github:...` (not `npm update`), which forces npm to re-resolve `main` and bypass the cached commit SHA in `package-lock.json`.
- Do **not** edit files inside `node_modules/custom-design-system/` — they're overwritten on every install. Edit in [`uds/`](uds/) instead.

## Routes

- `/mars` — the only page. The root path redirects there (see `nuxt.config.ts` routing if you add one).
