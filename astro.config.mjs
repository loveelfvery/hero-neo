import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 项目站：/hero-neo；本地与其它托管不设 BASE_PATH 即为根路径
const basePath = process.env.BASE_PATH?.replace(/\/$/, '') || '';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'https://loveelfvery.github.io/hero-neo',
  base: basePath || undefined,
  integrations: [mdx(), sitemap()],
});
