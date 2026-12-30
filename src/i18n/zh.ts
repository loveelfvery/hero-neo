import { awards, awardCategoryOrder } from '../data/awards';
import { careerStats, coreCapabilities } from '../data/highlights';
import { personalWorks, workCategoryOrder } from '../data/personalWorks';
import { hero, navItems, site } from '../data/site';
import { categoryMeta, eventsForPage, timeline } from '../data/timeline';
import type { I18nBundle, TimelinePageKey } from './types';

export const zhBundle: I18nBundle = {
  locale: 'zh',
  site: { ...site, logo: site.logo },
  navItems: [...navItems],
  hero: { ...hero },
  storyKicker: '星际档案 · 编年体',
  lang: { switchLabel: 'EN', switchAria: '切换到英文版', other: 'en' },
  pages: {
    awards: {
      title: '奖项与证书',
      subtitle: '职业资格、荣誉与软件著作权（脱敏扫描件，点击可查看大图）',
      description: `${site.name} — 奖项与证书`,
    },
    creations: {
      title: '个人作品',
      description: '微信创作、自有服务实验与公司科技落地',
      kicker: '创作归档 · 可扫码体验',
      subtitle:
        '摘自个人作品集：微信扫码体验、对外公开站点、自有服务与科技内容实验，以及任职期间取得软著的公司科技系统（详情见「履职作品」）。',
      wechatTitle: '微信 · 扫码体验',
      wechatLead: '使用微信扫一扫识别下图；点击卡片可查看原图。',
    },
    projects: {
      title: '作品集',
      subtitle: '公募履职期间代表性系统建设；微信创作与实验项目见「个人作品」。',
      description: '公募基金科技、数据平台与开源 side project',
      featured: 'Featured Projects',
      other: 'Other Projects',
    },
    blog: {
      title: '创作',
      subtitle: '文章存放在 Markdown，与页面皮肤解耦',
      description: '随笔、资管科技与可视化思考',
    },
    work: { capabilitiesTitle: '核心能力' },
  },
  timeline: [...timeline],
  categoryMeta: { ...categoryMeta },
  careerStats: [...careerStats],
  coreCapabilities: [...coreCapabilities],
  awards: awards.map((a) => ({ ...a })),
  awardCategoryOrder: [...awardCategoryOrder],
  personalWorks: personalWorks.map((w) => ({ ...w })),
  workCategoryOrder: [...workCategoryOrder],
};

export function zhEventsForPage(key: TimelinePageKey) {
  return eventsForPage(key);
}