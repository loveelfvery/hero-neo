/** 站点唯一事实来源：改文案只动本文件与 content/ 下的 Markdown。 */

export const site = {
  name: '刘远新',
  nameEn: 'Hero Neo',
  tagline: '18 年公募资管 · 7 年高管 · 金融云与 AI Coding 落地',
  description:
    '兼具战略与落地的公募基金科技高管：筹建一个月过检、科技成本较同业降低 40%+，牵头 AI 算力与六大核心业务系统；精通运营全链路与互联网金融裂变增长。本站归档求学、履职、荣誉与个人创作。',
  url: 'https://loveelfvery.github.io/hero-neo',
  locale: 'zh-CN',
  github: 'https://github.com/loveelfvery',
  email: '122716306@qq.com',
  /** public/ 下资源路径，不含 BASE_URL 前缀 */
  avatar: 'hero-neo-avatar.svg',
  /** 导航栏角标 */
  logo: 'logo-mark.svg',
  avatarAlt: 'Hero Neo — HN 品牌标识',
} as const;

/** 自建仓库（git remote origin），用于推送到 GitHub / 连接 Cloudflare Pages */
export const originRepo = {
  github: 'loveelfvery/hero-neo',
  cloneUrl: 'https://github.com/loveelfvery/hero-neo.git',
  defaultBranch: 'main',
} as const;

export type NavItem = { href: string; label: string; external?: boolean };

export const navItems: NavItem[] = [
  { href: '/', label: '首页' },
  { href: '/journey/', label: '生平' },
  { href: '/education/', label: '求学' },
  { href: '/work/', label: '工作' },
  { href: '/life/', label: '生活' },
  { href: '/awards/', label: '荣誉' },
  { href: '/creations/', label: '个人作品' },
  { href: '/blog/', label: '创作' },
  { href: '/projects/', label: '履职作品' },
];

export const hero = {
  greeting: 'Hero Neo · 个人星际档案已接入',
  title: site.name,
  subtitle: '公募基金 CIO · 金融云 · AI 独立创作 · 硕士 · 中共党员',
  lead: '18 年专注公募赛道 · 0→1 筹建与规模化运营 · LLM/RAG/Agent · 合规精益交付',
  badges: [
    '金融云',
    'LLM · RAG · Agent',
    '金融科技',
    'PMP',
    'CISP',
    '公募基金高管',
    '中级经济师',
    'DBA',
    '社会工作师',
  ],
  primaryCta: { href: '/journey/', label: '阅读生平' },
  secondaryCta: { href: '/creations/', label: '查看作品集' },
};