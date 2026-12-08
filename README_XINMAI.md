# 鑫脉星际档案

本仓库与 `AIHOTAG` **无包含关系**，位于同一工作区根目录下并列存放。

基于 [galaxy-theme-portfolio](https://github.com/FrankWkd-Plus/galaxy-theme-portfolio)（GPL-3.0）定制；上游主题见 Git remote `upstream`。

## 第一性原理

| 层级 | 放什么 |
|------|--------|
| `src/data/site.ts` | 站名、导航、Hero、联系方式 |
| `src/data/timeline.ts` | 生平 / 求学 / 工作 / 生活 时间线条目 |
| `src/content/projects/` | 作品集（Markdown） |
| `src/content/blog/` | 创作随笔（Markdown） |
| `src/pages/` | 只负责把数据渲染成页面 |

## 本地

```powershell
cd d:\workbuddywork\personal-site
npm install
npm run dev
```

## 冒烟测试（构建 + 预览 + 路由）

```bash
npm run smoke
```

## 部署（0 元静态托管）

构建命令：`npm run build`，输出目录：`dist`。可部署到 Cloudflare Pages / Vercel / GitHub Pages。

环境变量（可选）：`SITE_URL=https://你的域名` 用于 sitemap。

## 你要改的内容

1. `src/data/site.ts` — 姓名、邮箱、GitHub
2. `src/data/timeline.ts` — 真实经历
3. `src/content/projects/*.md` — 作品
4. `src/content/blog/*.md` — 创作文章