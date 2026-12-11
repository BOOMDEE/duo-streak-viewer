# DuoStreak Viewer

DuoStreak Viewer 是一个运行在 Cloudflare Workers 上的轻量展示页：它读取指定 Duolingo 用户的连续学习天数，并用极简、带环境光晕的页面呈现出来。

当前实现是一个零依赖的 Vanilla JavaScript + CSS Worker，不包含独立前端框架或数据库。

<div class="tip custom-block">
  <p class="custom-block-title">从这里开始</p>
  <p><a href="/guide/getting-started">快速部署</a> · <a href="/guide/how-it-works">了解运行机制</a> · <a href="/deployment">查看文档站部署</a></p>
</div>

## 项目特点

- **边缘运行**：应用入口由 Cloudflare Workers 执行。
- **单页输出**：Worker 在请求时生成完整 HTML，并返回当前 streak。
- **沉浸式视觉**：双层绿色光晕、呼吸式数字排版和连续天数标签共同构成展示效果。
- **依赖极少**：应用源码只有 `worker.js`，页面样式和脚本以内嵌方式提供。

## 重要边界

当前源码中的用户名写死为 `BOOMDEE_Mango`，数据来自 Duolingo 的 `2017-06-30/users?username=...` 接口。项目没有实现用户输入、管理后台、持久化存储或可配置的环境变量入口。

README 提到的缓存、地理位置逻辑和高负载统计属于项目说明中的背景描述；以当前 `worker.js` 的实际行为为准，详见[运行机制](/guide/how-it-works)。

## 直达入口

- [快速开始](/guide/getting-started)：本地预览和应用 Worker 部署
- [配置说明](/guide/configuration)：需要修改的位置与路由
- [开发指南](/development)：源码结构、验证和排错
- [GitHub 仓库](https://github.com/BOOMDEE/duo-streak-viewer)
