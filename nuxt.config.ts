// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap' },
      ],
    },
  },
  modules: ['@nuxtjs/tailwindcss'],
  components: [
    { path: '~/components', extensions: ['.vue'] },
  ],
  css: [
    'custom-design-system/tokens.css',
    'custom-design-system/scss/global.scss',
    'custom-design-system/scss/wizard-dialog.scss',
    'custom-design-system/scss/wizard-dialog.theme-dark.scss',
    'custom-design-system/scss/wizard-dialog.theme-mars.scss',
    'custom-design-system/scss/wizard-dialog.theme-winamp.scss',
  ],
})
