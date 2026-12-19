#!/usr/bin/env node
/** 从 suggestions/ 同步脱敏证书与个人作品图到 public/media（发布用） */
import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const awardSrc = join(root, 'suggestions', '个人奖项与证书-脱敏');
const workSrc = join(root, 'suggestions', '个人作品');
const awardDst = join(root, 'public', 'media', 'awards');
const workDst = join(root, 'public', 'media', 'works');

const awards = [
  ['CISP证书-刘远新.jpg', 'cisp.jpg'],
  ['eCertificate-ocp-dba证书-刘远新.jpg', 'ocp-dba.jpg'],
  ['上海金融科技中心建设三周年优秀成果.jpg', 'shanghai-fintech-award.jpg'],
  ['刘远新PMP.jpg', 'pmp.jpg'],
  ['刘远新总行新任基层管理者培养项目学习结业证书.jpg', 'manager-training.jpg'],
  ['刘远新智能投研技术联盟证书.jpg', 'smart-research-alliance.jpg'],
  ['刘远新社会工作积极分子.jpg', 'social-work-activist.jpg'],
  ['刘远新高管考试成绩单.jpg', 'fund-executive-exam.jpg'],
  ['基金从业资格证-刘远新.jpg', 'fund-license.jpg'],
  ['基金大数据平台软件著作权证书.jpg', 'copyright-bigdata.jpg'],
  ['太和之境数据管理软件著作权登记证书.jpg', 'copyright-taihe.jpg'],
  ['明耀运维管理软件著作权登记证书.jpg', 'copyright-mingyao.jpg'],
  ['灵枢玄鉴智慧管理平台软件著作权登记证书.jpg', 'copyright-lingshu.jpg'],
  ['社会工作者.jpg', 'social-worker.jpg'],
  ['移动互联网直销软件著作权登记证书.jpg', 'copyright-mobile-ds.jpg'],
  ['虹口区新时代奋斗先进个人.jpg', 'hongkou-advanced.jpg'],
  ['证券业执业证书.jpg', 'securities-license.jpg'],
  ['量化投资管理平台软件著作权证书.jpg', 'copyright-quant.jpg'],
  ['中级经济师.jpg', 'intermediate-economist.jpg'],
];

const works = [
  ['无畏AI.jpg', 'wuwei-ai.jpg'],
  ['无畏心盾.jpg', 'wuwei-shield.jpg'],
  ['风雨笑AI.jpg', 'fengyu-xiao-ai.jpg'],
  ['食神大师.jpg', 'chef-master.jpg'],
];

function copyPairs(srcDir, dstDir, pairs) {
  mkdirSync(dstDir, { recursive: true });
  for (const [from, to] of pairs) {
    const src = join(srcDir, from);
    const dst = join(dstDir, to);
    if (!existsSync(src)) {
      console.warn('skip missing', src);
      continue;
    }
    copyFileSync(src, dst);
    console.log('copied', to);
  }
}

copyPairs(awardSrc, awardDst, awards);
copyPairs(workSrc, workDst, works);
console.log('== import-suggestions-media: OK ==');