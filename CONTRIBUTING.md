# 投稿指南（Contributing）

欢迎广东工业大学同学向 **GDUT Collections** 投稿实用校园站点、学习工具与开源项目！

## 收录原则

1. 与广工学习、校园生活、开发效率或校内共享直接相关，且对同学有实际帮助。
2. 内容合规、无恶意弹窗或诱导收费；如有开源仓库建议一并提供。
3. 如仅限校园网内访问（例如 `.fg.` 域名或内网服务），请务必将 `campusOnly` 设为 `true` 并填写 `campusNote`。

## 如何通过 PR 投稿

1. Fork 本仓库并创建新分支（例如 `feat/add-my-project`）。
2. 编辑 [`src/data/projects.ts`](./src/data/projects.ts)，在 `PROJECTS` 数组中新增一条符合 `ProjectItem` 类型的记录：
   - `slug`：唯一路由标识（小写字母、数字与连字符，如 `my-tool`）
   - `name`：项目名称
   - `tagline`：一句话简介（建议 60 字以内）
   - `description`：详细介绍
   - `url`：站点访问地址
   - `repoUrl`（可选）：开源仓库地址
   - `campusOnly`：是否仅限校园网内访问
   - `campusNote`（可选）：校内访问说明
   - `category`：分类（如 `学习工具`、`实用工具`、`资源共享`）
   - `tags`：标签数组
   - `image`（可选）：预览图路径（放置于 `public/images/<slug>.webp`，建议 16:10 比例，体积尽量精简）
3. 本地运行校验确保构建通过：
   ```bash
   pnpm typecheck
   pnpm build
   ```
4. 提交 Commit 并向 `main` 分支发起 Pull Request，简单说明项目用途与访问方式即可。
