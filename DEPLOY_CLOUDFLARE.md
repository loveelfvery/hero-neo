# Hero Neo 个人站 · 上线与托管

## 当前线上地址

| 地址 | 说明 |
|------|------|
| **https://hero-neo.com** | 主域名（需在注册商按 [DOMAIN.md](./DOMAIN.md) 配 DNS） |
| https://loveelfvery.github.io/hero-neo/ | 自定义域生效后 GitHub 会跳转；未配 DNS 前可能样式/路径异常 |

更新内容：**`npm run deploy:pages`** → 约 1～2 分钟生效。

域名与 DNS 详见 **[DOMAIN.md](./DOMAIN.md)**。

---

# GitHub `origin` + Cloudflare Pages（备选）

仓库约定：

| Remote | 用途 |
|--------|------|
| `origin` | 你的仓库 `loveelfvery/hero-neo`，给 Cloudflare Pages 拉代码 |
| `upstream` | 主题上游 `FrankWkd-Plus/galaxy-theme-portfolio`，仅同步模板时用 |

本地路径：`d:\workbuddywork\personal-site`

---

## 一、GitHub 仓库（已完成）

- 仓库：<https://github.com/loveelfvery/hero-neo>
- 分支：`main` 已推送（`origin` 跟踪 `loveelfvery/hero-neo`）
- 本机已安装 **GitHub CLI**（`winget install GitHub.cli`），账号 `loveelfvery` 已登录

若需在其他机器克隆：

```powershell
git clone https://github.com/loveelfvery/hero-neo.git
cd hero-neo
git remote add upstream https://github.com/FrankWkd-Plus/galaxy-theme-portfolio.git
```

---

## 二、本机 `origin` 与后续推送

在 PowerShell：

```powershell
cd d:\workbuddywork\personal-site
git add -A
git commit -m "更新内容"
git push origin main
```

若推送报 `did not receive expected object`，先 `git fetch upstream` 再 `git push origin main`。

**同步上游主题（可选，偶尔做一次）：**

```powershell
git fetch upstream
git merge upstream/main
# 解决冲突后再 push origin
```

---

## 三、Cloudflare Pages 一键部署

### 3.1 接入 Git

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 授权 GitHub，选择仓库 **`loveelfvery/hero-neo`**
3. 分支：**`main`**

### 3.2 构建设置（Framework preset 选 None 或 Astro 均可，以下为准）

| 项 | 值 |
|----|-----|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`（仓库根） |

### 3.3 环境变量

在 **Settings → Environment variables**（Production + Preview 都建议加）：

| 变量名 | 示例值 | 说明 |
|--------|--------|------|
| `NODE_VERSION` | `20` | 与本地 Node 大版本一致 |
| `SITE_URL` | `https://hero-neo.pages.dev` | 换成 Cloudflare 分配或自定义域名，供 sitemap / canonical |

保存后 **Retry deployment** 或推送新 commit 触发构建。

### 3.4 自定义域名（可选）

Pages 项目 → **Custom domains** → 添加你的域名 → 按提示改 DNS（通常 CNAME 到 `*.pages.dev`）。

然后把 `SITE_URL` 与 `src/data/site.ts` 里的 `site.url` 改成最终域名。

---

## 四、部署后自检清单

- [ ] 首页显示 **刘远新**、**Hero Neo** 问候语与科幻头像
- [ ] `/journey/`、`/work/`、`/projects/` 内容正确
- [ ] 导航 GitHub 指向 `https://github.com/loveelfvery`
- [ ] `https://你的域名/sitemap-index.xml` 可访问
- [ ] 本地复测：`npm run smoke` → **PASS**

---

## 五、日常更新流程

```powershell
cd d:\workbuddywork\personal-site
# 改 site.ts / timeline.ts / src/content/*.md
npm run smoke
git add -A && git commit -m "更新生平/作品"
git push origin main
```

Cloudflare 会自动构建；失败时在 Pages → **Deployments** 查看构建日志。

---

## 六、替换头像

将真实照片或新图放到 `public/`，更新 `src/data/site.ts`：

```ts
avatar: '你的文件名.webp',
avatarAlt: '刘远新',
```

占位图当前为 `public/hero-neo-avatar.svg`（科幻头盔 + HN 标记）。