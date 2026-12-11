# 快速开始

## 环境要求

- Node.js 与 npm
- Cloudflare 账号
- Wrangler（可通过 `npx wrangler` 使用）

应用本身没有 npm 依赖；仓库根目录仅包含 `worker.js` 和应用 Worker 的 `wrangler.toml`。

## 本地预览

在仓库根目录执行：

```bash
npx wrangler dev --config wrangler.toml
```

Wrangler 会启动本地 Worker。打开终端输出的本地地址即可查看页面。

## 部署应用 Worker

```bash
npx wrangler deploy --config wrangler.toml
```

现有应用配置中的 Worker 名称是 `duo-streak-viewer`，自定义域名路由是 `duo.boomdee.online`。请不要用文档站配置替换它。

## 查看文档站

文档站是单独的 VitePress 项目：

```bash
cd docs
npm ci
npm run docs:dev
```

生产构建使用：

```bash
npm run docs:build
```
