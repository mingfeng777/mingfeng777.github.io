// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://mingfeng777.github.io',
  output: 'static',
  i18n: {
    defaultLocale: 'zh-tw',
    locales: ['zh-tw', 'en'],
    routing: {
      // 中文在 /，英文在 /en/
      prefixDefaultLocale: false,
    },
  },
});
