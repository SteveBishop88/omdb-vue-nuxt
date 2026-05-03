// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    omdbApiKey: '', // This will be overridden by NUXT_OMDB_API_KEY or OMDB_API_KEY in .env
  },
  modules: ['@pinia/nuxt'],
})
