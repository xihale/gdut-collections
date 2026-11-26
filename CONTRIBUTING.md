# 投稿指南

欢迎向 **GDUT Collections** 投稿广工校园实用站点与开源项目。

## 投稿方式

1. Fork 本仓库并新建分支。
2. 在 [`src/data/projects.ts`](./src/data/projects.ts) 的 `PROJECTS` 中追加一项 `ProjectItem`：
   - `slug` / `name` / `tagline` / `description`
   - `url`（以及可选的 `repoUrl`）
   - `campusOnly`：校内服务（如 `.fg.`）设为 `true` 并填写 `campusNote`
   - `category` / `tags` / 可选 `image`（放于 `public/images/<slug>.webp`）
3. 运行 `pnpm typecheck && pnpm build` 确认构建通过后发起 Pull Request。
