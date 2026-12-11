# 运行机制

每次请求到达 Worker 后，当前实现按以下顺序处理：

1. 将用户名 `BOOMDEE_Mango` 拼接到 Duolingo 用户接口 URL。
2. 使用 `fetch` 请求接口，并附带浏览器 User-Agent。
3. 解析 JSON，读取 `data.users[0].streak`。
4. 将 streak 插入 HTML 模板，返回 `text/html;charset=UTF-8`。
5. 如果上述流程抛出异常，返回状态码 `504` 和文本 `GATEWAY_TIMEOUT`。

页面本身不执行客户端 API 请求；数字已经在 Worker 生成 HTML 时写入响应。

## 当前响应行为

源码没有检查 HTTP 响应状态，也没有对缺失的 `users[0]` 或 `streak` 做单独的错误分类。因此数据结构变化或上游返回异常时，会进入统一的 504 分支。

## 页面视觉

光晕由 `.glow-1` 和 `.glow-2` 两个绝对定位元素组成，分别使用 `wave-1` 与 `wave-2` 动画；数字使用 `breathe-text` 动画改变字距和阴影。所有 CSS 都内嵌在 Worker 返回的 HTML 中。
