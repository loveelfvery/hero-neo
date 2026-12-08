/** 站点唯一事实来源：改文案只动本文件与 content/ 下的 Markdown。 */

export const site = {
  name: '刘远新',
  nameEn: 'Hero Neo',
  tagline: '十八年公募资管科技 · 从筹建到规模化 · 金融云与 AI 落地',
  description:
    '公募基金 CIO，长期从事基金科技、运营与互联网金融建设；擅长金融云、大数据、LLM/RAG/Agent 与强合规下的精益交付。个人站点 Hero Neo 归档生平、作品与创作。',
  url: 'https://loveelfvery.github.io/hero-neo',
  locale: 'zh-CN',
  github: 'https://github.com/loveelfvery',
  email: '122716306@qq.com',
  /** public/ 下资源路径，不含 BASE_URL 前缀 */
  avatar: 'hero-neo-avatar.svg',
  avatarAlt: 'Hero Neo — 科幻头像占位',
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
  subtitle: '公募基金 CIO · 金融云 · AI独立创作 · 硕士 · 中共党员',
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