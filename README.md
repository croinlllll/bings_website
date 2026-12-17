# Bings Limited

Bings 的三语网站使用 React、TypeScript 和 Vite。生产构建会预渲染各语言的页面，并生成站点地图和重定向规则。

## 品牌素材

[预览品牌素材](design/Bings-brand-preview.png) · [下载完整素材包](design/Bings-Brand-Kit.zip)

解压后打开 `Bings-Brand-Kit/index.html`，可离线切换字标配色，下载矢量文件、透明 PNG、图标和分享封面。网站构建只使用 `public/` 下的品牌资源，`design/` 中的素材包和预览图不随网站发布。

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
| `/blog/` 和七篇文章 | `src/pages/blog/` |
| `/about/`、`/finance/`、`/castdice/` 及各条款和隐私页面 | `src/AppWithRoutes.tsx` |

域名配置位于 `src/i18n/routes.ts` 和 `public/robots.txt`，联系邮箱及办公地址位于 `src/i18n/common.ts`。网站统计和站点验证默认关闭。

[2026-12-18 网站优化任务、发布检查与复查指标](docs/SEO-RELEASE-2026-12-18.md)
