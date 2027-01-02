export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxt/content'],
  devtools: { enabled: false },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+SC:wght@400;500;600&display=swap' }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  colorMode: { preference: 'dark', fallback: 'dark' },
  content: { experimental: { sqliteConnector: 'native' } },
  ui: { fonts: false },
  compatibilityDate: '2026-06-30',
  nitro: { prerender: { routes: ['/', '/photography', '/journal', '/lab', '/about'], crawlLinks: true } },
  eslint: { config: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } } },
  icon: {
    clientBundle: {
      scan: true,
      icons: [
        'lucide:maximize-2',
        'lucide:braces',
        'lucide:timer',
        'lucide:palette',
        'lucide:shield-check',
        'lucide:image-plus',
        'lucide:film',
        'lucide:camera',
        'lucide:sliders-horizontal'
      ]
    },
    provider: 'none'
  }
})
