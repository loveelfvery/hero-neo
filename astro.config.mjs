import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// 自定义域 hero-neo.com 使用根路径；仅当显式设置 BASE_PATH 时才加子路径（旧 github.io/hero-neo）
const basePath = process.env.BASE_PATH?.replace(/\/$/, '') || '';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'https://hero-neo.com',
  base: basePath || undefined,
  integrations: [mdx(), sitemap()],
});
