# RadishX 官网 UI 差异附录

- 运行时 token：`@radishintelligence/radish-ui-tokens`（`26.12.1-dev.da7d505` 受控产物，青玉 / 雾蓝语义底座），旧 `family-ui-tokens.css`（v26.7.3 暖纸副本）已移除。
- 共享组件与交互：`@radishintelligence/radish-ui-react`（`Button`、`IconButton`、`ToggleGroup`、`Tabs`、`Drawer`、`Dialog`、`Toast`、`Card`、`StatusBadge`、`Tag`、`DescriptionList`、`Empty`）。
- 首页、项目详情、About 与 Mascot：2026-12-19 路线 1（精炼现代技术官网尺度）React 实现；以现行实现和三端验收截图为本地视觉候选。
- 共享 Header / Footer / 容器原语：`global.css` 承载，页面样式按页面拆分。
- Profile：Brand 展示面（保留深青玉展台、深墨页脚、衬线展示字与 14 产品领域展面）。
- 页面范围、验收与下一步以 [当前规划](../planning/current.md) 为准。

本附录记录本站 token 映射、组件事实及规范偏离。RadishUI 是家族通用设计系统，不要求将本站品牌展示层回流到通用组件包。

## Token 实现

- `@radishintelligence/radish-ui-tokens/tokens.css` 是唯一的 `--rd-*` 语义底座；旧 `src/styles/family-ui-tokens.css` 已删除。
- `src/styles/tokens.css` 将通用语义映射到 `--rx-*`（其中 `--rx-text-muted` 收敛至 `--rd-text-secondary`，确保可读性），同时定义极薄的站点 Brand 展示变量。
- 当前引入顺序为 `@radishintelligence/radish-ui-tokens/tokens.css → @radishintelligence/radish-ui-react/styles.css → tokens.css → global.css → home-v2.css → project-v2.css → about-v2.css → mascot-v2.css`，见 `src/main.tsx`。
- `--rx-content-max` 与 RadishUI 展示站对齐为 `1184px`；顶栏固定 `56px`；桌面正文字号 `14px`，可见辅助文字下限统一为 `12px`（`--rd-font-size-xs`）。

## 站点特有 token

| Token | 用途 |
| --- | --- |
| `--rx-font-body` / `--rx-font-heading` / `--rx-font-mono` | 继承 `--rd-font-sans` / `--rd-font-mono`，保持轻量系统字体回退，未新增外部 Web 字体包 |
| `--rx-font-serif` | 品牌主张与 Mascot 主标衬线展示字栈（`"Noto Serif SC", "Songti SC", STSong, serif`） |
| `--rx-space-page-x` / `--rx-content-max` | 页面水平留白（`clamp(16px, 3vw, 32px)`）与 `1184px` 内容版心 |
| `--rx-bg-ink` / `--rx-text-on-ink` | 深墨页脚与反白前景 |
| `--rx-brand-stage` / `--rx-brand-stage-muted` | 首页 Mascot 横幅、Mascot 详情页与 About 索引卡的深青玉展台 |
| `--rx-accent-jade` / `--rx-accent-ink` / `--rx-accent-earth` / `--rx-accent-purple` / `--rx-accent-grayjade` | 14 个产品领域展面的强调色 |
| `--rx-motion-brand` | 品牌面板切换动效时长（`240ms`，`prefers-reduced-motion: reduce` 下归零） |

## 主题与暗色

- `src/app/theme.ts` 管理 `system / light / dark` 偏好、`localStorage` 与系统主题监听，并统一维护 `meta[name="theme-color"]`（浅 `#F4F8F6` / 深 `#181F20`）。
- `index.html` 在 React 执行前设置 `data-rd-theme` 与 `theme-color`，避免首屏闪烁。
- `src/app/metadata.ts` 已移除浅色 `theme-color` 硬覆盖（Q01 已修复）。
- `ThemeToggle.tsx` 基于 RadishUI `ToggleGroup`（`type="single"`、`size="sm"`）提供三段切换，桌面位于 56px 顶栏右侧，移动端位于导航 `Drawer` 底部。
- 暗色通过 `[data-rd-theme="dark"]` 消费 RadishUI 暗色语义，并在 `tokens.css` 中仅覆写少量 Brand 展示变量。

## 页面与组件

| 组件 | 实现位置 | 当前职责 |
| --- | --- | --- |
| 首页 Hero / 精选 | `HomeHero.tsx`、`ProjectArtwork.tsx`、`home-v2.css` | 紧凑双栏 Hero、RadishUI `Tabs` 四项精选切换、`Button asChild` 与领域视觉 |
| 首页项目目录 | `HomeCollection.tsx`、`homeShowcase.ts` | RadishUI `ToggleGroup` 分类筛选与 14 产品 3 列等高 `Card asChild` 网格 |
| 首页 Mascot | `HomeMascot.tsx`、`home-v2.css` | 紧凑深青玉横幅、透明立绘与角色入口 |
| 详情 Hero / 展面 | `ProjectPage.tsx`、`ProjectHeroArt.tsx`、`ProjectArtwork.tsx`、`project-v2.css` | 紧凑项目身份、`Button asChild`、`Tag` 与有图 / 无图领域展面 |
| 详情信息段 | `ProjectPage.tsx`、`project-v2.css` | Focus / Current state 等高双 `Card`（含 `DescriptionList` + `StatusBadge`）、Explore 外链卡与 Continue 4 列关联卡 |
| About | `AboutPage.tsx`、`RadishUIEntry.tsx`、`about-v2.css` | 紧凑索引卡、公众号二维码、QQ 号复制 + `Toast`（Q06 修复）、17 仓库 / 5 域名 3 列 `Card` 与 RadishUI `Dialog` |
| Mascot 详情 | `MascotPage.tsx`、`mascot-v2.css` | 深青玉展台、三形态 `Card`、7 张画廊、5 列 10 表情候选与 2×2 使用边界 |
| 404 空态 | `NotFoundPage.tsx`、`global.css` | RadishUI `Empty` 与返回首页 `Button asChild` |
| 共享 Header / Footer | `SiteHeader.tsx`、`SiteFooter.tsx`、`global.css` | 56px 顶栏、移动 `IconButton` + `Drawer` 与紧凑深墨页脚 |
| 轻量图标与状态映射 | `Icons.tsx`、`statusTone.ts` | 10 个内联 SVG 图标（零传递依赖）与项目状态到 `StatusBadge` 语义 tone 的映射 |

## 已知差异与处置

| 对照项 | 当前事实 | 处置 |
| --- | --- | --- |
| 字体来源 | 沿用 RadishUI `--rd-font-sans` / `--rd-font-mono` 系统回退栈，未引入 `@fontsource-variable/*` | 按决策 3A 保持首包轻量；如需与展示站逐像素对齐字体，另行评估授权 |
| 图标实现 | 站点页面使用本地 `src/components/ui/Icons.tsx` 内联 SVG，不直接从传递依赖 `lucide-react` 导入 | 避免 phantom dependency；共享组件内部图标继续由 `@radishintelligence/radish-ui-react` 自行承载 |
| 暗色精确设计 | 已完成三端（Chrome / Firefox / Safari）桌面与移动暗色可用性及实图复核 | 保持对比度与语义一致；暂不单独维护一套独立暗色稿 |
| 品牌展示层边界 | 深墨页脚、深青玉展台、衬线主标与 14 产品领域展面留在 RadishX | 严格留在产品层，不回流到 RadishUI 通用包 |

具体质量项、证据等级和验收状态见 [官网质量与对外表达收口](../features/site-quality-and-public-content.md) 与 [RadishUI 迁移记录](../features/radishui-pilot.md#refactor-route1-2026-12-19)。

## 维护规则

- 通用组件与 token 契约维护于 RadishUI，本站品牌层差异维护于本附录。
- 更新视觉基线时同步组件职责与样式引入顺序，删除已失效的历史描述。
- 阶段完成与验证事实记录到当前规划和开发日志，不在本附录重复维护进度清单。
