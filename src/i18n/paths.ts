import { withBase } from '../utils/baseUrl';
import type { Locale } from './types';

export function stripLocaleFromPath(relativePath: string): string {
  const normalized = relativePath.replace(/\/$/, '') || '/';
  if (normalized === '/en') return '/';
  if (normalized.startsWith('/en/')) {
    const rest = normalized.slice(3);
    return rest ? (rest.startsWith('/') ? rest : `/${rest}`) : '/';
  }
  return normalized;
}

export function localeFromPath(relativePath: string): Locale {
  const normalized = relativePath.replace(/\/$/, '') || '/';
  if (normalized === '/en' || normalized.startsWith('/en/')) return 'en';
  return 'zh';
}

export function pathForLocale(path: string, locale: Locale): string {
  const bare = path.startsWith('/') ? path : `/${path}`;
  const withSlash = bare === '/' ? '/' : bare.endsWith('/') ? bare : `${bare}/`;
  if (locale === 'en') {
    return withSlash === '/' ? '/en/' : `/en${withSlash}`;
  }
  return withSlash;
}

export function hrefForLocale(path: string, locale: Locale): string {
  const localized = pathForLocale(path, locale);
  const segment = localized.replace(/^\//, '');
  if (!segment) return withBase('');
  return withBase(segment);
}

export function switchLocaleHref(relativePath: string, target: Locale): string {
  return hrefForLocale(stripLocaleFromPath(relativePath), target);
}