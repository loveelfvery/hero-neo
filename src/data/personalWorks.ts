export type WorkCategory = '科技' | '对外服务' | '科技内容' | '游戏类' | '公司科技';

export type PersonalWork = {
  id: string;
  category: WorkCategory;
  platform?: string;
  title: string;
  note?: string;
  link?: string;
  image?: string;
  featured?: boolean;
};

/** 来源：suggestions/个人作品/个人作品集.xlsx + 展示图 */
export const personalWorks: PersonalWork[] = [
  {
    id: 'wuwei-ai',
    category: '科技',
    platform: '微信',
    title: '无畏AI小程序',
    note: '二维码',
    image: 'media/works/wuwei-ai.jpg',
    featured: true,
  },
  {
    id: 'wuwei-shield',
    category: '科技',
    platform: '微信',
    title: '无畏心盾小程序',
    note: '二维码',
    image: 'media/works/wuwei-shield.jpg',
    featured: true,
  },
  {
    id: 'fengyu-xiao-ai',
    category: '科技',
    platform: '微信',
    title: '风雨笑AI公众号',
    note: '二维码',
    image: 'media/works/fengyu-xiao-ai.jpg',
    featured: true,
  },
  {
    id: 'chef-master',
    category: '科技',
    platform: '微信',
    title: '食神大师小游戏',
    note: '二维码',
    image: 'media/works/chef-master.jpg',
    featured: true,
  },
  {
    id: 'hero-neo-archive',
    category: '对外服务',
    platform: '对外服务',
    title: '个人星际档案',
    link: 'https://loveelfvery.github.io/hero-neo/',
  },
  {
    id: 'ai-era-ark',
    category: '对外服务',
    platform: '对外服务',
    title: 'AI时代自救方舟',
    link: 'https://loveelfvery.github.io/invitecode/',
  },
  {
    id: 'aote-study',
    category: '科技内容',
    platform: '自有服务',
    title: '奥特学习闯关系统',
    note: '自有服务内网',
  },
  {
    id: 'family-mgmt',
    category: '科技内容',
    platform: '自有服务',
    title: '家庭管理系统',
    note: '自有服务内网',
  },
  {
    id: 'twintowers',
    category: '科技内容',
    platform: '自有服务',
    title: 'TwinTowers昆汀塔一体化平台',
    note: '自有服务内网',
  },
  {
    id: 'quant-research',
    category: '科技内容',
    platform: '自有服务',
    title: '量化投研平台',
    note: '自有服务内网',
  },
  {
    id: 'wkman-arch',
    category: '科技内容',
    platform: '自有服务',
    title: 'wkman建筑设计管理系统',
  },
  {
    id: 'xianyu-helper',
    category: '科技内容',
    platform: '自有服务',
    title: '咸鱼怼怼砍',
  },
  {
    id: 'sunfund',
    category: '科技内容',
    platform: '自有服务',
    title: 'sunfund阳光私募',
    note: 'ArchimedesFund',
  },
  {
    id: 'aihotag',
    category: '科技内容',
    platform: '自有服务',
    title: 'AIHOTAG资讯知识库',
  },
  {
    id: 'hk-ro-prep',
    category: '科技内容',
    platform: '自有服务',
    title: '香港RO备考系统',
  },
  {
    id: 'accounting-prep',
    category: '科技内容',
    platform: '自有服务',
    title: '中级会计备考系统',
  },
  {
    id: 'history-speeches',
    category: '科技内容',
    platform: '自有服务',
    title: '海外历史演讲档案',
  },
  {
    id: 'english-dialogue-agent',
    category: '科技内容',
    platform: '自有服务',
    title: '英语对话学习智能体Agent',
  },
  {
    id: 'ebook-tts-agent',
    category: '科技内容',
    platform: '自有服务',
    title: '电子书转语音智能体Agent',
  },
  {
    id: 'arpgone-mod',
    category: '游戏类',
    title: 'arpgone-flare-mod',
  },
  {
    id: 'maze-duo',
    category: '游戏类',
    title: '双人迷宫大闯关',
    note: 'ipad访问',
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
    note: '金融职工竞赛三等奖',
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
    title: '明耀智能运维管理系统',
  },
  {
    id: 'sse-fintech-cloud',
    category: '公司科技',
    title: '新型金融科技基础设施-上交所金融行业云',
    note: '上海金融科技中心建设三周年优秀成果奖',
  },
  {
    id: 'finance-knowledge-base',
    category: '公司科技',
    title: '金融业务知识库',
    note: '公募基金、证券、期货、银行、保险、金融科技',
  },
];

export const workCategoryOrder: WorkCategory[] = ['科技', '对外服务', '科技内容', '游戏类', '公司科技'];