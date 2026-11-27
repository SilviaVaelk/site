// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.silviavaelk.com',
  base: '/',
  trailingSlash: 'ignore',
  // Old Squarespace addresses → new pages, so existing links keep working
  redirects: {
    '/digital-painting': '/work/digital-painting',
    '/experiments': '/work/experiments',
    '/archives': '/work/archives',
    '/free-murdja-font': '/work/murdja-typeface',
    '/nlvaktiisaar': '/work/nolvak-tiisaar',
    '/beach-break': '/work/beach-break',
    '/new-page': '/work/the-reflector-lettering',
    '/you-are-here-now': '/work/you-are-here-now',
    '/slit-scanner': '/work/slit-scanner',
  },
});
