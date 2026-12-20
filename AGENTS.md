# RadishX 协作约定

本文件为 RadishX 仓库提供启动级长期约束。本文件与 [RadishIntelligence/.github `agent-policy/v1`](https://github.com/RadishIntelligence/.github/tree/main/agent-policy/v1) 对齐，且**单仓完全自包含**（单仓会话启动时无需跨仓读取外部文件）；当前阶段、临时门禁与专题细节归 `docs/` 承载，不堆进入口文件。

## 称呼、语言与基本原则

- 对话开场或结束总结称呼项目所有者为 `萝卜SAMA`。
- 默认使用中文讨论、说明、提交总结与记录，代码、命令、路径、配置键、URL 和外部产品名保留原文。
- `docs/` 是正式文档真相源；阶段、优先级、停止线和“当前不做”以[当前规划](docs/planning/current.md)为准。
- 按任务路由按需读取必要文档，不默认展开历史日志；文档与实现冲突时先定位过期方再统一口径。
- 严格区分本地构建、浏览器检查与线上部署证据，不把未执行的检查写成已通过。

## 任务文档路由

| 任务 | 优先读取 |
| --- | --- |
| 当前阶段、优先级、下一步 | [当前规划](docs/planning/current.md) |
| Agent 协作、执行授权、文档分层 | [Agent 协作与执行规则](docs/development/agent-collaboration.md) |
| 页面、功能、素材替换或发布目标 | [功能与目标文档](docs/features/README.md)及对应 feature 文档 |
| 工程结构、前端、响应式、验证和提交 | [开发规范](docs/development/standards.md) |
| 视觉方向、RadishUI 差异与历史 family-ui | [UI 差异附录](docs/design/ui-addendum.md)、[视觉规范](docs/design/visual-guidelines.md)、[family-ui](docs/design/family-ui/README.md) |
| 素材准入、授权、转换和公开使用 | [素材治理](docs/assets/materials.md) |
| Vercel、域名、跳转和发布边界 | [Vercel 与域名](docs/deployment/vercel.md) |
| 已完成结果、验证证据和遗留风险 | [开发日志](docs/devlogs/README.md) |

## 协作与推进规则

- **开工核对工作区**：修改前先查 `git status`、当前分支与暂存区，保护脏工作区，不覆盖无关改动。
- **生命周期只读降级**：若[当前规划](docs/planning/current.md)标注 `PAUSED`、`FROZEN` 或 `MAINTENANCE`，默认锁定只读；无故障、安全问题或明确恢复指令不启动新开发。
- **两级方案确认**：需求明确且不触及架构、契约、安全、依赖、许可、素材授权或部署边界时直接实施。
- **高风险先查后问**：遇到只读请求、实质歧义或高风险边界时，先完成独立只读查证，再一次性集中列出方案与待确认项。
- **子代理策略**：允许自主使用只读调研或审阅子代理；并发写入须先明确文件分工，由单一整合者收口共享状态与验证。
- **原子流与防噪音**：支持一次授权“精确提交 → 推送 `master`”原子流；默认不把 push 或部署作为下一步建议或反复追问。

## 操作与授权边界

### 可直接执行

- 已授权任务范围内的本仓库文件读写与定向文档同步。
- 只读 Git 检查与工作区差异核对。
- 类型检查、Vite 生产构建、入口指南检查与本地发布静态验证。

### 须事前说明并取得当次授权

- 以下操作执行前须说明目标、命令与影响并取得当次授权，历史记录或前一步通过不延续授权。
- 安装或更新依赖，或引入外部图片、字体、库及第三方服务。
- 启动 `npm run dev` 或 `npm run preview` 等长期进程；验证结束后须停止清理。
- 批量处理或转换素材（须说明输入/输出目录、尺寸、格式、覆盖与恢复方式）。
- 本地提交（未要求时）、推送远端 `master`、部署 Vercel 或修改 DNS 配置。

### 默认不执行 / 严禁

- 严禁覆盖原始素材，严禁修改已归档设计源、预览或评审记录。
- 严禁跨工作区修改兄弟项目，严禁把兄弟项目代码整包迁入本仓。
- 严禁在官网中承载实际业务、登录、后台、数据库或服务端 API。
- 严禁执行破坏性 Git 操作（如 `reset`、`rebase` 改写共享历史或 `force push`），不覆盖无关改动。
- 严禁在 JSX 中扩散硬编码颜色、阴影或复杂布局值，不在提交中附加 AI 署名。

## 本项目长期边界与领域红线

- **官网定位**：RadishX 是 Radish 系列静态多页面官网与统一入口（Vite + React + TypeScript），仅承担项目矩阵、介绍、Mascot 与 About 展示。
- **域名边界**：`radishx.com` 为 canonical 主域，`www.radishx.com` 为兼容跳转；各产品子域不属于本官网路由或 rewrite。
- **多端一等目标**：PC 与移动端均为一等目标；视觉、布局或响应式改动至少检查一个桌面视口与一个移动视口。
- **设计底座**：共享设计底座与交互组件采用 `RadishUI`（`@radishintelligence/radish-ui-tokens` / `@radishintelligence/radish-ui-react`）。
- **品牌扩展与历史参考**：`docs/design/family-ui/` 保留为历史基准与 Brand 参考；官网局部品牌扩展优先使用 `--rx-*` token（详见[UI 差异附录](docs/design/ui-addendum.md)）。
- **素材准入**：候选素材进入正式页面前必须按[素材治理](docs/assets/materials.md)核验来源、授权与使用范围。
- **编码与周志**：文本遵循 UTF-8 无 BOM、LF 与末尾换行；重要推进、验证与遗留风险按 Asia/Shanghai 日期记入 `docs/devlogs/YYYY-Www.md`。

## Git、验证与高频命令

- **单分支策略**：本地与远端只保留 `master`，常规任务直接在主工作树 `master` 推进，不自动新建临时分支或 PR。
- **隔离分支**：确需隔离或并行探索时统一使用 `agent/<topic>`，合回 `master` 前须明确确认。
- **推送与生产部署**：未要求提交时只交付本地差异与验证结果；推送 `master` 可能触发 Vercel 生产自动部署，须明确授权。
- **提交规范**：遵循 Conventional Commits 并使用当前用户身份，不添加 AI 署名。

```bash
npm run check:agent-guides  # 检查 CLAUDE.md 指针、编码换行、链接与入口预算
npm run type-check          # TypeScript 静态类型检查
npm run build               # TypeScript 类型检查 + Vite 生产构建
npm run check:local-release # 校验构建产物、静态图片、sitemap 与 robots
```

## 入口文件维护

- 仅跨任务、跨阶段、启动即生效且无法仅靠专题路由承载的规则可写入本文件，阶段状态与临时门禁归 `docs/`。
- `AGENTS.md` 为唯一编辑源，`CLAUDE.md` 保持精确 3 行 `@AGENTS.md` 指针模板。
- 根入口硬上限为 `300` 行 / `20 KB`（`20480` 字节），由 `scripts/check-agent-guides.mjs` 自动检查。
- 修改本文件后须运行 `npm run check:agent-guides` 校验模板、编码、链接与篇幅预算。
