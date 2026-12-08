# 自定义域名 `hero-neo.com`

站点对外主域名：**https://hero-neo.com**（可选 **https://www.hero-neo.com** 跳转到主域）。

GitHub 仓库已写入 `public/CNAME`，发布到 `gh-pages` 后会生效。你只需在**域名注册商 DNS** 里加记录（购买域名后操作，约 5～30 分钟生效）。

---

## 1. 购买域名

在任意注册商购买 **`hero-neo.com`**（阿里云万网、腾讯云 DNSPod、Cloudflare Registrar、Namecheap、GoDaddy 等均可）。

若 `hero-neo.com` 已被占用，可改用 `heroneo.com`、`hero-neo.dev` 等，买好后把本仓库 `public/CNAME`、`src/data/site.ts` 的 `url`、部署脚本里的 `SITE_URL` 改成同一域名。

---

## 2. DNS 记录（推荐同时配根域 + www）

### 根域 `hero-neo.com`（必做）

在 DNS 控制台添加 **4 条 A 记录**（主机记录 `@`），指向 GitHub Pages：

| 类型 | 主机记录 | 记录值 |
|------|----------|--------|
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |

（部分厂商支持 **ALIAS/ANAME** 指到 `loveelfvery.github.io`，与上面 A 记录二选一即可。）

### `www` 子域（建议）

| 类型 | 主机记录 | 记录值 |
|------|------|--------|
| CNAME | www | `loveelfvery.github.io` |

然后在 GitHub：**仓库 → Settings → Pages → Custom domain** 中只填 `hero-neo.com`；`www` 会在 DNS 生效后由 GitHub 证书覆盖（或再在 Pages 里加 `www.hero-neo.com`）。

### 可选：只用 Cloudflare

1. 域名 NS 切到 Cloudflare  
2. `@` 用上述 4 条 A，或 CNAME flatten 到 `loveelfvery.github.io`（仅 Pro 部分套餐支持 flatten 到 apex）  
3. **SSL/TLS → 全严格**（DNS 生效且 GitHub 已签发证书后）  
4. 关闭过长的「始终 HTTPS」与 GitHub 冲突时，以 GitHub Pages 后台「Enforce HTTPS」为准  

---

## 3. GitHub 侧（已完成 / 可自检）

1. 仓库 [loveelfvery/hero-neo](https://github.com/loveelfvery/hero-neo) → **Settings → Pages**  
2. **Custom domain** 应为：`hero-neo.com`  
3. DNS 检测通过后勾选 **Enforce HTTPS**  
4. `gh-pages` 分支根目录存在文件 **`CNAME`**（内容为 `hero-neo.com`）  

本地更新内容后执行：

```powershell
npm run deploy:pages
```

构建已按**根路径**发布（无 `/hero-neo` 前缀），自定义域打开即为科幻风首页。

---

## 4. 验证

DNS 生效后：

```text
https://hero-neo.com/
https://hero-neo.com/journey/
```

浏览器访问应出现深色星空主题；旧的  
`https://loveelfvery.github.io/hero-neo/` 在自定义域配置成功后通常会 **301 跳转到 hero-neo.com**。

检查 DNS（本机）：

```powershell
nslookup hero-neo.com
nslookup www.hero-neo.com
```

---

## 5. 常见问题

| 现象 | 处理 |
|------|------|
| GitHub Pages 提示域名未验证 | 等 DNS 传播；确认 A/CNAME 无拼写错误 |
| 证书未签发 | 等最多 24h；先去掉 CDN 橙色代理（仅 DNS）试一次 |
| 仍走长链接 `/hero-neo/` | 重新 `npm run deploy:pages`，并强刷浏览器 |