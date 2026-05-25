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

## Routes

- `/mars` — the only page. The root path redirects there (see `nuxt.config.ts` routing if you add one).
