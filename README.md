# GDUT Collections

广工实用站点与开源项目收录（Static Next.js 16 Export）。

## 特性

- 纯静态导出（`output: 'export'`），产物位于 `out/`，可直接部署至任意静态托管。
- 纯前端手动连通性探测：点击「检测全部」或单卡「测连通」触发浏览器端 `fetch(..., { mode: 'no-cors' })` 探测（5000ms 超时），页面加载时零自动请求。
- 区分公网站点与 `.fg.` 校内站点，提供明确标识与访问提示。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 类型检查与静态构建

```bash
pnpm typecheck
pnpm build
```

## 投稿收录

欢迎广工学子通过 Pull Request 投稿实用站点与开源项目，详情请查看 [CONTRIBUTING.md](./CONTRIBUTING.md)。
