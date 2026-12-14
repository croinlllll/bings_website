# Bings Limited

Bings 的三语网站使用 React、TypeScript 和 Vite。生产构建会预渲染各语言的页面，并生成站点地图和重定向规则。

## 本地运行

使用 Node.js 22 和 npm，在项目根目录执行

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

打开 [简体中文](http://127.0.0.1:3000/zh/)、[繁體中文](http://127.0.0.1:3000/zh-HK/) 或 [English](http://127.0.0.1:3000/en/)。根路径默认使用繁体中文。询价表单在浏览器内生成邮件草稿，需要用户自行发送。

## 检查与构建

```sh
npm run lint
npm test
npm run build
npm run preview
```

## 页面与配置

三种语言沿用相同的页面路径。完整列表见 `src/i18n/routes.ts`。

| 路径（省略语言前缀） | 入口 |
| --- | --- |
| `/` | `src/App.tsx` 和 `src/components/home/` |
| `/enterprise/`、`/partner/`、`/monitor/`、`/mac-rental/` | `src/pages/business/`、`src/pages/monitor/` 和 `src/pages/mac/` |
| `/blog/` 和五篇文章 | `src/pages/blog/` |
| `/about/`、`/finance/`、`/castdice/` 及各条款和隐私页面 | `src/AppWithRoutes.tsx` |

域名配置位于 `src/i18n/routes.ts` 和 `public/robots.txt`，联系邮箱及办公地址位于 `src/i18n/common.ts`。网站统计和站点验证默认关闭。
