# 开发指南

## 目录结构

```text
.
├── worker.js            # 应用 Worker 与内嵌 HTML/CSS
├── wrangler.toml        # 应用 Worker 配置（不要覆盖）
├── wrangler.docs.toml   # 文档 Worker 配置
└── docs/                # VitePress 文档站
```

## 修改应用页面

应用没有单独的 HTML、CSS 或 JS 文件。修改 `worker.js` 中的模板、样式或动画后，可用 Wrangler 本地预览：

```bash
npx wrangler dev --config wrangler.toml
```

## 修改文档

文档页面使用 Markdown，站点配置位于 `docs/.vitepress/config.mts`。本地构建：

```bash
cd docs
npm ci
npm run docs:build
```

构建产物位于 `docs/.vitepress/dist`，由独立文档 Worker 的 assets 配置提供服务。

## 排错提示

- 页面显示 `GATEWAY_TIMEOUT`：检查 Duolingo 上游请求、响应 JSON 结构以及网络访问。
- 页面没有预期的 streak：确认用户名和 `users[0].streak` 字段仍符合当前接口响应。
- 文档部署失败：确认 Actions 中配置了 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`，并检查 Worker 名称与域名是否为文档站配置。

不要把应用 Worker 的 D1、R2、OAuth、Actions 或其他运行配置复制到本项目；当前仓库的应用配置应保持独立。
