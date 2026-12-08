# Hero Neo 个人站（刘远新）

**对外访问**：https://hero-neo.com（DNS 见 [DOMAIN.md](./DOMAIN.md)；未生效前备用：https://loveelfvery.github.io/hero-neo/）

独立于 [AIHOTAG](../AIHOTAG) 的个人站点仓库，基于 [galaxy-theme-portfolio](https://github.com/FrankWkd-Plus/galaxy-theme-portfolio)（GPL-3.0）定制。

**本地路径**：`d:\workbuddywork\personal-site`（与 `AIHOTAG` 同级）

详细说明见 [README_XINMAI.md](./README_XINMAI.md)。

```powershell
npm install
npm run dev      # 开发
npm run smoke    # 构建 + 预览 + 路由冒烟
```

内容与配置见 `src/data/`、`src/content/`。**部署**：GitHub `origin` + Cloudflare Pages 步骤见 [DEPLOY_CLOUDFLARE.md](./DEPLOY_CLOUDFLARE.md)（仓库名 `loveelfvery/hero-neo`）。