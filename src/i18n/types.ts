import type { NavItem } from '../data/site';

export type Locale = 'zh' | 'en';

export type TimelineCategory = 'bio' | 'education' | 'work' | 'life';

export type TimelineEvent = {
  id: string;
  category: TimelineCategory;
  period: string;
  title: string;
  summary: string;
  tags?: string[];
};

export type TimelinePageKey = Exclude<TimelineCategory, 'bio'> | 'journey';

export type HighlightStat = {
  id: string;
  label: string;
  value: string;
  detail?: string;
};

export type AwardItem = {
  id: string;
  title: string;
  category: string;
  image: string;
};

export type PersonalWork = {
  id: string;
  category: string;
  platform?: string;
  title: string;
  note?: string;
  link?: string;
  image?: string;
  featured?: boolean;
};

export type SiteInfo = {
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  github: string;
  email: string;
  avatar: string;
  logo?: string;
  avatarAlt: string;
};

export type HeroContent = {
  greeting: string;
  title: string;
  subtitle: string;
  lead: string;
  badges: string[];
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
};

export type I18nBundle = {
  locale: Locale;
  site: SiteInfo;
  navItems: NavItem[];
  hero: HeroContent;
  storyKicker: string;
  lang: { switchLabel: string; switchAria: string; other: Locale };
  pages: {
    awards: { title: string; subtitle: string; description: string };
    creations: {
      title: string;
      description: string;
      kicker: string;
      subtitle: string;
      wechatTitle: string;
      wechatLead: string;
    };
    projects: { title: string; subtitle: string; description: string; featured: string; other: string };
    blog: { title: string; subtitle: string; description: string };
    work: { capabilitiesTitle: string };
  };
  timeline: TimelineEvent[];
  categoryMeta: Record<
    TimelinePageKey,
    { title: string; subtitle: string; filter?: TimelineCategory[] }
  >;
  careerStats: HighlightStat[];
  coreCapabilities: string[];
  awards: AwardItem[];
  awardCategoryOrder: string[];
  personalWorks: PersonalWork[];
  workCategoryOrder: string[];
};