# 配置说明

## Duolingo 用户

`worker.js` 中的 `fetch` 函数将用户名写为：

```js
const username = "BOOMDEE_Mango";
```

如需展示另一位公开用户，应修改这一行并重新部署。当前项目没有通过请求参数、环境变量或 KV 配置用户名的逻辑。

## 数据接口

源码请求：

```text
https://www.duolingo.com/2017-06-30/users?username=<用户名>
```

请求带有 `User-Agent: Mozilla/5.0`，然后读取响应 JSON 的 `users[0].streak` 字段。

## 应用路由

根目录 `wrangler.toml` 保持应用 Worker 配置：

```toml
name = "duo-streak-viewer"
main = "worker.js"
```

它还声明了 `duo.boomdee.online` 自定义域名。文档站使用根目录的 `wrangler.docs.toml`，名称为 `duo-streak-viewer-docs`，域名为 `docs.duo-streak-viewer.boomdee.dpdns.org`；两者相互独立。

## 页面样式

页面样式直接写在 `worker.js` 返回的 HTML 中，包括：

- 深色背景和 Duolingo 绿色强调色
- 两层径向光晕动画
- 10rem 连续天数数字
- `letter-spacing` 呼吸动画
- `Consecutive Days` 标签和固定引言
