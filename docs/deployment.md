# 部署说明

## 文档 Worker

文档站使用根目录 `wrangler.docs.toml`，与应用的 `wrangler.toml` 分开：

- Worker：`duo-streak-viewer-docs`
- 静态资源：`./docs/.vitepress/dist`
- 自定义域名：`docs.duo-streak-viewer.boomdee.dpdns.org`
- 部署类型：Cloudflare Workers 静态资源（不是 Pages）

关联项目已有的 `duolingo-userinfo-reader-docs` Worker 和 `docs.duoinfo.boomdee.dpdns.org` 旧域名不在本仓库中，本项目不迁移、不覆盖，也不修改其 DNS。

## GitHub Actions

`.github/workflows/docs-deploy.yml` 仅在 `main` 分支的文档相关路径变化时运行，也支持手动 dispatch。它执行 `npm ci`、VitePress 构建，然后调用：

```bash
npx wrangler deploy --config wrangler.docs.toml
```

工作流只引用以下标准 Actions secret 名称，不读取或打印秘密值：

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

若任一 secret 未配置，工作流会输出明确提示并跳过部署，不会伪称已上线。应用 Worker 的部署配置不会被此工作流调用。
