/** 简历核心量化与能力锚点，用于工作页与首页摘要 */

export type HighlightStat = {
  id: string;
  label: string;
  value: string;
  detail?: string;
};

export const careerStats: HighlightStat[] = [
  { id: 'years', label: '公募资管从业', value: '18 年', detail: '履历集中于头部/特色公募' },
  { id: 'mgmt', label: '高级管理', value: '7 年+', detail: 'CIO · 研发总监/处长' },
  { id: 'team', label: '团队规模', value: '11+20', detail: '正式 + 外包（淳厚 CIO 期）' },
  { id: 'cost', label: '科技建设成本', value: '↓40%+', detail: '较同业可比口径' },
  { id: 'prep', label: '筹建科技就绪', value: '1 个月', detail: '一次性通过证监会现场检查' },
  { id: 'gpu', label: 'AI 算力', value: '6×H800', detail: '自主 Coding 落地六大系统' },
  { id: 'products', label: '产品运营', value: '26+30', detail: '公募 + 专户全流程零差错' },
  { id: 'sales', label: '线上销售接入', value: '70+', detail: '期货 40+ · 第三方 30+' },
];

export const coreCapabilities: string[] = [
  '顶层战略与一线落地兼具的基金科技高管，完整合规履历与可验证业绩',
  '0→1 筹建与 1→100 规模化：金融云、大数据、LLM/RAG/Agent、智能运维全栈落地',
  '基金运营全生命周期：估值、清算、账户、头寸与多券商结算，履职零风险零差错',
  '精益科技与团队统筹：高性价比建设、极简流程、跨部门与集团资源协同',
];