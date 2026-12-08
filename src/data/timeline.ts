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
      '十八年专注公募基金赛道：从一线系统研发到高管，经历多家头部/特色公募的筹建与规模化。本站把求学、履职与代表性项目收拢为可索引的静态归档，并承接开源与创作（GitHub: loveelfvery）。',
    tags: ['长期主义', '可验证产出'],
  },
  {
    id: 'edu-1',
    category: 'education',
    period: '2001 — 2005',
    title: '山东大学 · 信息与计算科学（本科）',
    summary: '985 本科，打好数学与计算基础，为后续金融系统研发与数据平台建设铺路。',
    tags: ['985', '本科'],
  },
  {
    id: 'edu-2',
    category: 'education',
    period: '2005 — 2008',
    title: '华南理工大学 · 系统工程（硕士）',
    summary: '985 硕士，系统工程专业，强化复杂系统建模与工程化思维，与此后资管科技架构与治理工作一脉相承。',
    tags: ['985', '硕士'],
  },
  {
    id: 'work-1',
    category: 'work',
    period: '2007 — 2010',
    title: '招商基金管理有限公司 · 信息技术部研发经理',
    summary:
      '负责注册登记（TA）及中登分 TA（LOF）自主研发与改版：分销售机构、分基金并行清算，大数据量场景下清算效率提升约 70%；首批支持中登 TXT 接口与多市场 LOF 清算。获评年终评估优/卓越。',
    tags: ['TA', '注册登记', '清算优化'],
  },
  {
    id: 'work-2',
    category: 'work',
    period: '2010 — 2013',
    title: '国海富兰克林基金管理有限公司 · 信息技术部项目经理',
    summary:
      '主导数据中心与营销数据主题、全面预算与网上报销、投研平台、金融数据中心、专户账户与 GIPS 披露等建设；整合 TA/估值/清算等多源数据，服务高管、营销、投研与运营。',
    tags: ['数据平台', '投研', 'BI'],
  },
  {
    id: 'work-3',
    category: 'work',
    period: '2013 — 2019',
    title: '兴业基金管理有限公司 · 信息技术部研发总监 / 处长',
    summary:
      '筹备组成员：机房与核心系统建设，通过证监会现场检查。统筹公募与资管子公司核心业务研发（投资交易、估值、清算、直销、微信交易、投研等）；负责兴业宝、直销银行接入、前中后台一体化、灾备与虚拟化等专项。多次获评优秀干部，任产品评审会与科技治理委员会常务委员。',
    tags: ['筹备', '核心系统', '兴业宝'],
  },
  {
    id: 'work-4',
    category: 'work',
    period: '2019 — 至今',
    title: '淳厚基金管理有限公司 · 首席信息官（副总经理）',
    summary:
      '高级管理人员：信息科技、基金运营、互联网金融与期货相关管理；科技治理与估值委员会主任。一个月完成公募筹建科技运营准备并通过现场检查；首家采用上交所金融云，科技建设成本较同业降低 40% 以上。牵头 AI Coding 与六大 AI 相关系统（含大数据平台、量化投资、灵枢玄鉴、明曜运维等，均获软著）；互联网营销与 40+ 期货、30+ 第三方销售接入；26 只公募与 30 只专户全流程零差错运营。',
    tags: ['CIO', '金融云', 'AI 落地'],
  },
  {
    id: 'life-1',
    category: 'life',
    period: '荣誉',
    title: '履职与集体认可',
    summary:
      '历任公司年度优秀人物、先进集体；2022 年上海市虹口区「新时代奋斗先进个人」。职业资格、软著与荣誉证书已脱敏归档，见站点「荣誉」栏目。',
    tags: ['荣誉', '证书'],
  },
  {
    id: 'life-2',
    category: 'life',
    period: '业余',
    title: 'AI 独立创作与个人作品',
    summary:
      '微信侧：无畏 AI、无畏心盾、风雨笑 AI、食神大师等；另有自有服务实验与游戏类项目。作品集见「个人作品」栏目；开源探索见 GitHub（loveelfvery）。',
    tags: ['小程序', '公众号', 'AI 创作'],
  },
];

export const categoryMeta: Record<
  Exclude<TimelineCategory, 'bio'> | 'journey',
  { title: string; subtitle: string; filter?: TimelineCategory[] }
> = {
  journey: {
    title: '生平档案',
    subtitle: '求学、履职与代表性项目，按时间轴阅读。',
    filter: ['bio', 'education', 'work', 'life'],
  },
  education: {
    title: '求学',
    subtitle: '山东大学本科、华南理工大学系统工程硕士。',
    filter: ['education'],
  },
  work: {
    title: '工作',
    subtitle: '招商基金、国海富兰克林、兴业基金、淳厚基金 CIO 履历摘要。',
    filter: ['work'],
  },
  life: {
    title: '生活',
    subtitle: '荣誉、开源与创作 —— 工牌之外的一面。',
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