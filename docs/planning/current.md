# 当前规划

最后更新：2026-12-19（RadishUI 全站重构路线 1 已在本地 `master` 提交 `94438df` / `cc4ceda`，待推送与预览确认）

## 当前阶段

2026-12-19 按萝卜SAMA 确认的「方案 A + 方式 A + 轻量系统字体 + 路线 1（精炼现代技术官网）」完成 RadishX 全站采用 RadishUI 重构（Phase 1–5）的本地实施与跨端验证，改动已在本地 `master` 完成提交（`94438df`、`cc4ceda`，基线 `777a4ce`），待推送与预览确认，尚未推送、尚未部署。详情、包哈希、体量对比与三端证据见 [RadishUI 迁移记录](../features/radishui-pilot.md#refactor-route1-2026-12-19) 与 [2026-W51 日志](../devlogs/2026-W51.md)。

2026-10-17 的 R2.2 实现与双端截图归档为前一代基线，原阶段摘要与测量快照保留在[本周日志](../devlogs/2026-W44.md)。

## 实现、验收与发布状态

- React 与本地验证：2026-12-19 路线 1 全站重构已通过 `type-check`、`check:local-release`、`check:agent-guides`、`check:http-smoke`（18 路由 / 29 图）、Chrome 71/71（1440 / 390 / 320 × 明暗）、Firefox 159.0.1（30/30）、Safari 27.3（30/30）及 `777a4ce` 回滚演练，并顺带修复 Q01 / Q03 / Q05 / Q06；真实辅助技术、实体设备、浏览器整页 200% 缩放与线上核验仍待补。
- RadishUI 全站采用（本地已提交候选）：已从旧 `26.11.1` `/about` 有限试点升级为全站消费 `@radishintelligence/radish-ui-*`（`26.12.1-dev.da7d505` 受控产物），涵盖 12 个共享组件、青玉/雾蓝语义底座与十四个产品矩阵页面；改动已在本地 `master` 提交（`94438df`、`cc4ceda`），待萝卜SAMA 推送与线上预览确认。范围与证据见 [RadishUI 迁移记录](../features/radishui-pilot.md#refactor-route1-2026-12-19)。
- 设计：R2.2 以 React 实现、已确认的双端截图和页面专题为视觉基线。2026-11-14 停用 Pencil，取消 R2.2 的 `.pen` 回填。[视觉规范](../design/visual-guidelines.md#设计评审与源稿)
- 线上：2026-11-14 官网仓库迁入 `RadishIntelligence/RadishX`，沿用 `DaBaiLuoBo/radish-x` 和主域 `radishx.com`。组织仓库 `master` 的自动生产部署和官网 HTTP smoke 已通过迁移验收。R2.2 的线上覆盖仍按对应发布候选核验。[迁移验收](../deployment/vercel.md#2026-11-14-迁入-radishintelligence)
- RadishUI 有限试点：2026-11-11 在 `feature/radishui-about-entry` 本地完成实施与技术验收（Chrome 231 / Safari 9 / Firefox 9，干净安装与实际回滚）；2026-11-12 所有者确认有限采用。PR #1 已合并（`72bdcfd`）并部署，生产核验通过。范围与边界见[有限试点](../features/radishui-pilot.md#2026-11-12-采用登记与发布状态)。
- About 密度：2026-11-11 所有者确认后完成页面尺度修订（主标题上限 96→80、区块 64→48、区块留白 96→64、索引卡 460→380、仓库行 96→76）；Chrome 1440 / 390 明暗、Safari 1440、Firefox 1440 / 390 抽查通过。已随 PR #1 合并上线；生产 `/about` 核验通过。详见 [About 专题](../features/about-contact-surface.md#2026-11-11-密度修订)。

## 当前活跃目标

当前第一顺位为请萝卜SAMA 复审已在本地 `master` 提交（`94438df`、`cc4ceda`）的 **2026-12-19 RadishUI 全站重构（路线 1）** 页面效果、尺度收紧与三端验证结果，并确认推送与预览/发布时机；后续再单独评估发布候选、Q07 静态 SEO 输出与线上核验（推送与 Vercel 部署需另行明确授权）。

## 历史批次

2026-11-01 按所有者要求同步为十三产品，新增 RadishForge；组织展示统一为「萝卜智能 · Radish Intelligence」，官网名保持 RadishX，组织入口指向 `RadishIntelligence`。Root、Memory、Ink 等状态按本地文档纠正；Checker 仍为配套仓库。只有 Radish 与 Ink 保留已确认的独立 Web 入口。范围、来源与本轮验证见[产品矩阵同步](../features/product-matrix-refresh.md#2026-11-01-组织品牌与十三产品同步)。当时的仓库归属决定见[历史评估](../deployment/vercel.md#2026-11-01-迁入组织评估未执行)。

2026-11-14 官网仓库迁入 `RadishIntelligence/RadishX`，Vercel 继续由原项目 `DaBaiLuoBo/radish-x` 承载，主域为 `radishx.com`。[迁移记录](../deployment/vercel.md#2026-11-14-迁入-radishintelligence)

2026-11-02 按所有者确认同步 RadishUI：公开入口为 `https://ui.radishx.com/`，作为共享基础设施进入 About 与页脚，不增加独立产品数量或官网路由。About 更新为 16 个仓库、5 项域名、3 个独立 Web 入口；组织 Profile 补充设计系统入口，个人主页与个人 GitHub Profile 本轮不改。范围、来源与验证见[RadishUI 批次](../features/product-matrix-refresh.md#2026-11-02-radishui-共享基础设施入口)和 [W45 日志](../devlogs/2026-W45.md)。

2026-11-08 按所有者确认开展 RadishUI 临时消费测试（不计入正式产品试点）：在 About 页用共享 `Button` + `Dialog` 做入口卡，验证 tarball 消费与旧 family-ui token 层的桥接；本地实现与限定浏览器检查已完成，所有者已确认视觉；依赖版本已同步 RadishUI 26.11.1，分支仅在本机，未推送、未部署、未合并 `master`。该测试不进入正式发布，也不计入 RadishUI F-02.6 产品采用。范围、依赖、例外、结果与回滚见[RadishUI 临时消费测试](../features/radishui-pilot.md)。

2026-11-10 所有者确认两库规划收口。本轮只修改文档；正式试点实施、安装、服务与远端操作尚未开始。RadishUI 自身已获确认的运行基线、RadishX 11 月 8 日临时消费、11 月 9 日临时副本延迟加载原型分别记录；后两者不计正式采用。产品侧范围和验收见[有限试点计划](../features/radishui-pilot.md#formal-pilot-closeout)。

## 后续顺序

当前阅读链：[整体规划](overview.md) → [质量主线](../features/README.md#quality) → [有限收口批次](../features/site-quality-and-public-content.md#finite-closeout)；页面与设计源工作继续由[整合目标](../features/site-design-refinement.md#后续批次)维护。

1. 校准内容与 Q01–Q09 现状，明确本批仍存在的问题、被替代项和后置项；清单已有源码核对结果，仍需按项补齐本批范围外的浏览器与公开入口证据。
2. 按质量专题完成必要修正及定向双端验证；不因旧清单重复修复已不存在的实现，也不将局部源码核对写成全站通过。
3. 确定发布候选与范围，获对应授权后核验线上版本、正式路由、资源和 `www` 跳转。
4. 2026-12-19 全站重构已在本地 `master`（`94438df`、`cc4ceda`）将旧 `26.11.1` `/about` 有限试点升级为全站消费 RadishUI（`26.12.1-dev.da7d505` 受控产物、12 个共享组件）。后续将 vendored 受控产物切换为 RadishUI 正式发行包（如 `26.12.1` 及后续版本）时，按具体需求单独评估兼容性与回滚。
5. 本批关闭后，SEO 静态输出按独立范围评审。

本轮已完成 R2.2 四条页面线与共享层的 React 实现，且四页双端截图已获所有者确认；当前线上覆盖以对应发布候选实测为准。后续如果调整精选、分类、展陈层级、信息密度或页面素材，仍以所有者确认为准。

## 内容维护与功能扩展

内容维护不依赖新增功能条件：发现定位、维护状态、文档地址、可用入口或公开说明可能过期时，可以进入核验与文案整理。核验需记录来源和日期，不从旧官网状态推断兄弟项目今天仍处于同一阶段。

新增页面、素材入口或功能扩展至少需要以下依据之一：

- 某项目有新的正式公开成果，需要官网同步介绍或入口。
- 正式 Logo、真实截图、公开视频、Demo、文档站或下载页已具备明确来源与授权。
- 域名、发布计划或素材授权发生变化，需要官网同步。
- 明确的品牌表达或信息架构需求，已确认目标和影响范围。

进入实现前维护对应 `docs/features/*.md`；素材按准入清单审核，较大视觉调整按[视觉评审流程](../design/visual-guidelines.md#设计评审与源稿)推进。公开状态核验方式见 [收口目标](../features/site-quality-and-public-content.md)。

## 当前不推进

- 不重做整个品牌；R2.2 已覆盖首页、详情页、About 与 Mascot，完整暗色精确稿后续按需评审。
- 不将静态 HTML 输出评估当作新框架、服务端业务或部署改动的执行授权。
- 不迁入兄弟项目代码或未审核素材，不把临时项目标识声明为正式 Logo。
- 不开放 Mascot 下载、素材包、社交贴纸包或外部分发；不无依据生成缩略图。
- 不启动 seasonal 页面、活动 Banner 或节日彩蛋。
- 不引入后台、数据库、登录、CMS 或统计服务。
- 不修改项目独立子域为本官网路由 / rewrite，不自行推送或部署。
- 不为未部署项目登记或展示暂定域名、禁用访问按钮或“即将上线”暗示。

## 跨目标风险与待决事项

- R2.2 四个页面线均为 React-first，线上版本仍需核验。本地构建通过不能代替发布证据。
- 当前官网矩阵已对齐为十四个产品（在 2026-11-01 十三产品基线上新增 RadishChat）。官网产品介绍路由已纳入本地 HTTP smoke，各独立产品的生产可用性仍待分别核验。
- 首批 10 张单张表情 Web 图的裁切偏移已于 2026-10-17 修复：按源表情格实际卡片边界重裁为 256×256，逐张复核无相邻行标签；原图未改，旧公开图备份在 `output/expression-crop-2026-10-17/backup/`。
- SEO 静态输出、未知路径响应和验证入口仍处于方案准备，不预设工具或依赖。
- R2.2 全站标题保留 `-0.02em` 展示字距与含 `vw` 的 `clamp()`；后续按桌面、移动及文字缩放证据处理，不继续扩大负字距。
- 新 Logo、截图、视频、下载授权与 seasonal 目标仍待正式材料；没有材料时采用文字定位与临时标识，既有概念图继续保留边界说明。

## 专题入口

- [官网整体规划](overview.md)：长期目标、四条能力主线与阶段出口。
- [功能与目标索引](../features/README.md)：页面目标、已完成基线和素材准备。
- [开发规范](../development/standards.md)：工程结构、内容维护和验证能力边界。
- [素材治理](../assets/materials.md)：来源、公开展示、授权与撤回。
- [Vercel 与域名](../deployment/vercel.md)：canonical、兼容入口、项目独立子域及部署记录要求。
- [开发日志](../devlogs/README.md)：已完成工作、日期化验证和剩余限制。

官网继续只承担 Radish 系列项目展示与公共入口。`radishx.com` 为 canonical，`www.radishx.com` 为兼容入口；Radish 与 RadishInk 提供独立产品 Web 入口，RadishUI 另有 `ui.radishx.com` 设计系统工程预览，其他项目不登记或展示暂定子域，`x.radishx.com` 继续保留给 Labs、实验入口或统一跳转用途，本轮不启用。
