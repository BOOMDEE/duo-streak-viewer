import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",
  title: "DuoStreak Viewer",
  description: "DuoStreak Viewer 的中文项目文档：在 Cloudflare Workers 上展示 Duolingo 连续学习天数。",
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { text: "快速开始", link: "/guide/getting-started" },
      { text: "配置说明", link: "/guide/configuration" },
      { text: "开发指南", link: "/development" },
    ],
    sidebar: [
      {
        text: "项目指南",
        items: [
          { text: "项目概览", link: "/" },
          { text: "快速开始", link: "/guide/getting-started" },
          { text: "配置说明", link: "/guide/configuration" },
        ],
      },
      {
        text: "深入了解",
        items: [
          { text: "运行机制", link: "/guide/how-it-works" },
          { text: "开发指南", link: "/development" },
          { text: "部署说明", link: "/deployment" },
        ],
      },
    ],
    search: { provider: "local" },
    socialLinks: [
      { icon: "github", link: "https://github.com/BOOMDEE/duo-streak-viewer" },
    ],
    footer: {
      message: "独立社区项目，非 Duolingo 官方产品。",
      copyright: "Copyright © BOOMDEE",
    },
  },
});
