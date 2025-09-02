// @ts-check
import { defineConfig } from 'astro/config'

import sitemap from '@astrojs/sitemap'

// https://astro.build/config
export default defineConfig({
  site: 'https://lotsofs.fun',

  image: {
    domains: ['images.prismic.io'],
  },

  integrations: [sitemap()],
})
