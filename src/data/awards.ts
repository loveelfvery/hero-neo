export type AwardCategory = '职业资格' | '荣誉奖项' | '软件著作权';

export type AwardItem = {
  id: string;
  title: string;
  category: AwardCategory;
  image: string;
};

/** 脱敏扫描件：路径相对 public/ */
export const awards: AwardItem[] = [
  { id: 'fund-license', title: '基金从业资格', category: '职业资格', image: 'media/awards/fund-license.jpg' },
  { id: 'securities-license', title: '证券业执业证书', category: '职业资格', image: 'media/awards/securities-license.jpg' },
  { id: 'fund-executive-exam', title: '公募基金高级管理人员资格考试', category: '职业资格', image: 'media/awards/fund-executive-exam.jpg' },
  { id: 'pmp', title: 'PMP 项目管理专业人士', category: '职业资格', image: 'media/awards/pmp.jpg' },
  { id: 'cisp', title: 'CISP 注册信息安全专业人员', category: '职业资格', image: 'media/awards/cisp.jpg' },
  { id: 'ocp-dba', title: 'Oracle OCP DBA', category: '职业资格', image: 'media/awards/ocp-dba.jpg' },
  { id: 'social-worker', title: '社会工作师', category: '职业资格', image: 'media/awards/social-worker.jpg' },
  { id: 'intermediate-economist', title: '中级经济师（工商管理）', category: '职业资格', image: 'media/awards/intermediate-economist.jpg' },
  { id: 'hongkou-advanced', title: '上海市虹口区新时代奋斗先进个人', category: '荣誉奖项', image: 'media/awards/hongkou-advanced.jpg' },
  { id: 'social-work-activist', title: '社会工作积极分子', category: '荣誉奖项', image: 'media/awards/social-work-activist.jpg' },
  { id: 'manager-training', title: '新任基层管理者培养项目结业证书', category: '荣誉奖项', image: 'media/awards/manager-training.jpg' },
  { id: 'smart-research-alliance', title: '智能投研技术联盟证书', category: '荣誉奖项', image: 'media/awards/smart-research-alliance.jpg' },
  { id: 'shanghai-fintech-award', title: '上海金融科技中心建设三周年优秀成果', category: '荣誉奖项', image: 'media/awards/shanghai-fintech-award.jpg' },
  { id: 'copyright-bigdata', title: '基金大数据平台软件著作权', category: '软件著作权', image: 'media/awards/copyright-bigdata.jpg' },
  { id: 'copyright-quant', title: '量化投资管理平台软件著作权', category: '软件著作权', image: 'media/awards/copyright-quant.jpg' },
  { id: 'copyright-taihe', title: '太和之境数据管理软件著作权', category: '软件著作权', image: 'media/awards/copyright-taihe.jpg' },
  { id: 'copyright-lingshu', title: '灵枢玄鉴智慧管理平台软件著作权', category: '软件著作权', image: 'media/awards/copyright-lingshu.jpg' },
  { id: 'copyright-mingyao', title: '明曜智能运维管理软件著作权', category: '软件著作权', image: 'media/awards/copyright-mingyao.jpg' },
  { id: 'copyright-mobile-ds', title: '移动互联网直销软件著作权', category: '软件著作权', image: 'media/awards/copyright-mobile-ds.jpg' },
];

export const awardCategoryOrder: AwardCategory[] = ['职业资格', '荣誉奖项', '软件著作权'];