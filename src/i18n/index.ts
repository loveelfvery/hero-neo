import type { I18nBundle, Locale, TimelinePageKey, TimelineEvent } from './types';
import { enBundle } from './en';
import { zhBundle, zhEventsForPage } from './zh';

const bundles: Record<Locale, I18nBundle> = {
  zh: zhBundle,
  en: enBundle,
};

export type { Locale, I18nBundle, TimelineEvent, TimelinePageKey };

export function getI18n(locale: Locale): I18nBundle {
  return bundles[locale];
}

export function eventsForPage(locale: Locale, key: TimelinePageKey): TimelineEvent[] {
  const spec = getI18n(locale).categoryMeta[key];
  const allowed = new Set(spec.filter ?? []);
  return getI18n(locale).timeline.filter((e) => allowed.has(e.category));
}

export {
  hrefForLocale,
  localeFromPath,
  pathForLocale,
  stripLocaleFromPath,
  switchLocaleHref,
} from './paths';