export type WorkCategory = '科技' | '科技内部' | '游戏类' | '公司科技';

export type PersonalWork = {
  id: string;
  category: WorkCategory;
  platform?: string;
  title: string;
  note?: string;
  image?: string;
  featured?: boolean;
};

/** 来源：suggestions/个人作品/个人作品集.xlsx + 展示图 */
export const personalWorks: PersonalWork[] = [
  {
    id: 'wuwei-ai',
    category: '科技',
    platform: '微信',
    title: '无畏AI 小程序',
    note: 'AI 助手与创作实验',
    image: 'media/works/wuwei-ai.jpg',
    featured: true,
  },
  {
    id: 'wuwei-shield',
    category: '科技',
    platform: '微信',
    title: '无畏心盾小程序',
    note: '微信扫码体验',
    image: 'media/works/wuwei-shield.jpg',
    featured: true,
  },
  {
    id: 'fengyu-xiao-ai',
    category: '科技',
    platform: '微信',
    title: '风雨笑 AI 公众号',
    note: '内容创作与传播',
    image: 'media/works/fengyu-xiao-ai.jpg',
    featured: true,
  },
  {
    id: 'chef-master',
    category: '科技',
    platform: '微信',
    title: '食神大师小游戏',
    note: '微信小游戏',
    image: 'media/works/chef-master.jpg',
    featured: true,
  },
  {
    id: 'aote-study',
    category: '科技内部',
    platform: '自有服务',
    title: '奥特学习闯关系统',
    note: '学习与闯关训练（内网部署）',
  },
  {
    id: 'family-mgmt',
    category: '科技内部',
    platform: '自有服务',
    title: '家庭管理系统',
    note: '家庭事务与账户管理',
  },
  {
    id: 'quant-research',
    category: '科技内部',
    platform: '自有服务',
    title: '量化投研平台',
    note: '投研与策略实验环境',
  },
  {
    id: 'wkman-arch',
    category: '科技内部',
    platform: '自有服务',
    title: 'wkman 建筑设计管理系统',
  },
  {
    id: 'xianyu-helper',
    category: '科技内部',
    platform: '自有服务',
    title: '咸鱼怼怼砍',
    note: '电商辅助工具实验',
  },
  {
    id: 'sunfund',
    category: '科技内部',
    platform: '自有服务',
    title: 'sunfund 阳光私募',
    note: 'ArchimedesFund 私募实验',
  },
  {
    id: 'aihotag',
    category: '科技内部',
    platform: '自有服务',
    title: 'AIHOTAG 资讯知识库',
    note: '资讯采集与知识归档',
  },
  {
    id: 'hk-ro-prep',
    category: '科技内部',
    platform: '自有服务',
    title: '香港 RO 备考系统',
  },
  {
    id: 'accounting-prep',
    category: '科技内部',
    platform: '自有服务',
    title: '中级会计备考系统',
  },
  {
    id: 'history-speeches',
    category: '科技内部',
    platform: '自有服务',
    title: '海外历史演讲档案',
  },
  {
    id: 'english-dialogue-agent',
    category: '科技内部',
    platform: '自有服务',
    title: '英语对话学习智能体 Agent',
    note: '口语练习与对话辅导',
  },
  {
    id: 'ebook-tts-agent',
    category: '科技内部',
    platform: '自有服务',
    title: '电子书转语音智能体 Agent',
    note: '长文朗读与有声书实验',
  },
  {
    id: 'arpgone-mod',
    category: '游戏类',
    title: 'arpgone-flare-mod',
    note: 'ARPG 模组实验',
  },
  {
    id: 'maze-duo',
    category: '游戏类',
    title: '双人迷宫大闯关',
    note: 'iPad 访问 · 双人对战迷宫',
  },
  {
    id: 'wechat-trade',
    category: '公司科技',
    title: '微信交易平台',
    note: '基金公司微信交易',
  },
  {
    id: 'quant-platform-corp',
    category: '公司科技',
    title: '量化投资管理平台',
  },
  {
    id: 'bigdata-corp',
    category: '公司科技',
    title: '大数据平台',
    note: '金融系统职工竞赛三等奖',
  },
  {
    id: 'taihe-corp',
    category: '公司科技',
    title: '太和之境数据管理平台',
  },
  {
    id: 'lingshu-corp',
    category: '公司科技',
    title: '灵书玄鉴管理平台',
  },
  {
    id: 'mingyao-corp',
    category: '公司科技',
    title: '明曜智能运维管理系统',
  },
  {
    id: 'sse-fintech-cloud',
    category: '公司科技',
    title: '新型金融科技基础设施 · 上交所金融行业云',
    note: '上海金融科技中心建设三周年优秀成果奖',
  },
];

export const workCategoryOrder: WorkCategory[] = ['科技', '科技内部', '游戏类', '公司科技'];