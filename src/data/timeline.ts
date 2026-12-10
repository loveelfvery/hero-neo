export type TimelineCategory = 'bio' | 'education' | 'work' | 'life';

export type TimelineEvent = {
  id: string;
  category: TimelineCategory;
  period: string;
  title: string;
  summary: string;
  tags?: string[];
};

/** 时间线：数组顺序即展示顺序；后续只增改条目即可。 */
export const timeline: TimelineEvent[] = [
  {
    id: 'bio-1',
    category: 'bio',
    period: '档案说明',
    title: 'Hero Neo 星际档案',
    summary:
      '18 年公募基金行业经验、7 年高级管理，履历集中于招商、国海富兰克林、兴业、淳厚等公募机构。从一线 TA/数据平台研发到 CIO，兼具 0→1 筹建攻坚与 1→100 规模化运营；本站将求学、履职量化业绩、荣誉与个人 AI 创作收拢为可索引归档（GitHub: loveelfvery）。',
    tags: ['18 年公募', '金融云', 'AI Coding'],
  },
  {
    id: 'edu-1',
    category: 'education',
    period: '2001 — 2005',
    title: '山东大学（985）· 信息与计算科学（本科）',
    summary: '夯实数学与计算基础，为后续注册登记清算、维度建模与金融数据平台建设奠定基础。',
    tags: ['985', '本科'],
  },
  {
    id: 'edu-2',
    category: 'education',
    period: '2005 — 2008',
    title: '华南理工大学（985）· 系统工程（硕士）',
    summary: '系统工程专业，强化复杂系统建模与工程化思维，与此后资管科技架构治理、跨部门协同一脉相承。',
    tags: ['985', '硕士'],
  },
  {
    id: 'work-1',
    category: 'work',
    period: '2007 — 2010',
    title: '招商基金管理有限公司 · 信息技术部研发经理',
    summary:
      '注册登记（TA）及中登分 TA（LOF）自主研发：分销售机构、分基金并行清算，清算效率提升约 70%；首批支持中登 TXT 接口与多市场多 LOF 产品清算。承担 QDII、货币分级、定投营销数据等研发；数据中心营销报表支撑认购/保有/资金流分析。2008—2009 年终评估获优/卓越。',
    tags: ['TA', '并行清算', 'LOF'],
  },
  {
    id: 'work-2',
    category: 'work',
    period: '2010 — 2013',
    title: '国海富兰克林基金管理有限公司 · 信息技术部项目经理',
    summary:
      '主导数据中心与 40 个数据主题、全面预算与网上报销、投研平台、金融数据中心、专户账户与 GIPS/QFII 披露等建设；整合 TA/估值/清算/投研等多源数据，服务 12 个部门经营分析。2010、2011 年度优秀员工（当责奖等）。',
    tags: ['数据平台', '投研', 'GIPS'],
  },
  {
    id: 'work-3',
    category: 'work',
    period: '2013 — 2019',
    title: '兴业基金管理有限公司 · 信息技术部研发总监 / 处长',
    summary:
      '筹备组成员：机房与核心系统建设，一次通过证监会现场检查。统筹公募及兴业财富资管子公司全栈系统研发，支撑 80 只公募、60 只专户运作；兴业宝 T+0、直销银行接入、前中后台一体化、同城灾备（99.99% 可用性）等专项。2013/2015/2016 优秀干部；产品评审会、科技治理委员会常务委员。',
    tags: ['筹备', '兴业宝', '灾备'],
  },
  {
    id: 'work-4',
    category: 'work',
    period: '2019 — 2026',
    title: '淳厚基金管理有限公司 · 首席信息官（副总经理）',
    summary:
      '高级管理人员，分管信息科技、基金运营、互联网金融与期货相关管理；科技治理与估值委员会主任。1 个月内完成公募筹建科技运营准备并一次过检；首家采用上交所金融云，科技建设成本较同业降低 40%+。部署 6×NVIDIA H800 等 AI 基础设施，AI Coding 落地微信交易平台、大数据平台、量化投资、太和之境、灵枢玄鉴、明曜运维等六大系统（均获软著）。001 号裂变营销与 H5 全线上开户，交易效率提升 50%+、线上销售数十亿；接入 40+ 期货、30+ 第三方销售。26 只公募、30 只专户多券商结算全流程零差错运营。多次年度优秀人物与先进集体；2022 年虹口区新时代奋斗先进个人。',
    tags: ['CIO', '金融云', 'H800'],
  },
  {
    id: 'life-1',
    category: 'life',
    period: '荣誉',
    title: '履职与集体认可',
    summary:
      '历任公司年度优秀人物、先进集体；筹备敬业奉献奖；上海金融科技中心建设三周年应用组优秀成果（金融行业云）；大数据平台获金融系统职工竞赛创新案例三等奖等。职业资格与证书脱敏扫描见「荣誉」栏目。',
    tags: ['荣誉', '软著', '竞赛'],
  },
  {
    id: 'life-2',
    category: 'life',
    period: '业余',
    title: 'AI 独立创作与个人作品',
    summary:
      '微信侧：无畏 AI、无畏心盾、风雨笑 AI 公众号、食神大师小游戏等；另有量化投研、知识库等自有服务实验与游戏类项目。作品集见「个人作品」；开源探索见 GitHub（loveelfvery）。',
    tags: ['小程序', '公众号', '小游戏'],
  },
];

export const categoryMeta: Record<
  Exclude<TimelineCategory, 'bio'> | 'journey',
  { title: string; subtitle: string; filter?: TimelineCategory[] }
> = {
  journey: {
    title: '生平档案',
    subtitle: '求学、18 年公募履职与代表性项目，按时间轴阅读。',
    filter: ['bio', 'education', 'work', 'life'],
  },
  education: {
    title: '求学',
    subtitle: '山东大学信息与计算科学本科、华南理工大学系统工程硕士。',
    filter: ['education'],
  },
  work: {
    title: '工作',
    subtitle: '招商基金 → 国海富兰克林 → 兴业基金 → 淳厚基金 CIO：筹建、金融云与 AI 六大系统落地摘要。',
    filter: ['work'],
  },
  life: {
    title: '生活',
    subtitle: '荣誉、证书、开源与个人创作 —— 工牌之外的一面。',
    filter: ['life'],
  },
};

export function eventsForPage(
  key: keyof typeof categoryMeta,
): TimelineEvent[] {
  const spec = categoryMeta[key];
  const allowed = new Set(spec.filter ?? []);
  return timeline.filter((e) => allowed.has(e.category));
}