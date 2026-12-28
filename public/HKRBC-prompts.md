# HKRBC 前端 UI/UX 与架构重构指导 Prompts（AIA Qi Design System）

> **使用方式**：按 **Phase 1 → Phase 2 → Phase 3** 顺序依次发送给代码库 Agent。每完成一个 Phase 先运行 `npx tsc --noEmit` 与 `npm run build` 验证界面与构建无误，再推进下一阶段。
> **已确认约束**：保留 `#04173A` 侧栏底色并与 AIA Qi 调和；暂保留 `Arial, Helvetica, sans-serif` 字体（通过 CSS 变量预留后续专属字体替换入口）。

---

## Prompt 1（Phase 1）：AIA Qi 视觉底座收口 + 金融排版秩序

```markdown
你现在需要为 HKRBC 前端（`frontend/src`）执行 Phase 1 UI 视觉系统重构：在不改变任何业务逻辑与接口的前提下，统一 AIA Qi Design System 风格、调和 `#04173A` 侧边栏，并彻底治理字号、色板与表格排印混乱问题。

### 核心审美与克制原则（严格遵守）
1. **克制用色（AIA Qi 原则）**：Digital Red（`#D31145`）仅用于每页最多 1 个主 CTA、Active Tab 下划线与侧栏 2–3px 左侧指示条，版面占比严格控制极低；其余界面全部使用**纯无彩度中性炭灰阶（Digital Charcoal）+ 白色表面**，彻底清除 Tailwind `slate` 蓝灰与写死的亮蓝/高饱和红绿黄。
2. **禁止视觉噪音**：不要堆砌高饱和彩色胶囊、不要给每个元素套重边框、不要在 UI 中使用任何 Emoji 或特殊 Unicode 符号，所有图标统一使用项目已安装的 `lucide-react`（统一 `size={15}` / `strokeWidth={1.75}`）。
3. **保留现有硬约束**：
   - 左侧导航栏保留已审批的 `#04173A` 底色，但彻底移除刺眼的 `#004CC2` 亮蓝激活块；
   - 字体栈暂保留 `Arial, Helvetica, sans-serif`，但必须通过 CSS 变量（`--aia-font-heading` / `--aia-font-body` / `--aia-font-mono`）声明，方便后续无缝切换为公司专属字体。

### 具体改造任务
1. **统一 Design Tokens（`src/styles.css` & `frontend/vite.config.ts`）**：
   - 将主色统一为 AIA Digital Red：`--aia-color-action: #D31145`（hover `#B30E3A`，tint `#FDF2F5`）。
   - 收敛中性炭灰阶（纯中性灰，无蓝偏）：text `#1A1F24` / secondary `#5C6670` / muted `#87919B` / divider `#E8EBEE` / border `#D8DDE2` / subtle-bg `#F4F5F7` / canvas `#F7F8FA` / surface `#FFFFFF`。
   - 补齐缺失的语义与阴影 Token：
     - `success`（底 `#ECFDF5` / 字 `#067647`）
     - `warning`（底 `#FFFBEB` / 字 `#B45309`）
     - `danger`（底 `#FEF2F2` / 字 `#B91C1C`，替代原品红 `#D40C74`）
     - `info`（底 `#F0F7FF` / 字 `#1D4ED8`）
     - `shadow-xs`（卡片轻阴影）、`shadow-md`（下拉/浮层）、`shadow-xl`（Drawer/Modal/悬浮条）。
   - 删除未被引用的死代码 `src/index.css` 与 `src/App.css`，清理 `frontend/index.html` 中写死的旧色值。

2. **调和 `#04173A` 侧边栏（`components/SidebarNav.tsx`）**：
   - 保留 `bg-nav` (`#04173A`)，移除 `#004CC2` 激活背景与写死的 `BADGE_COLORS`。
   - 激活项改为极克制的低饱和磨砂态（`bg-white/10 text-white font-medium`）+ 左侧 `3px` AIA Red (`#D31145`) 竖向指示条；未激活文字 `text-white/70 hover:text-white hover:bg-white/[0.06]`；分割线统一 `border-white/[0.08]`。
   - 侧栏折叠状态 `collapsedPreference` 持久化至 `localStorage`。

3. **收敛基础 UI 组件与消除重复实现**：
   - 统一 `components/ui/typography.tsx` 与 `components/PageHeader.tsx` 的字号冲突（页面主标题统一 `16px–17px font-semibold tracking-[-0.01em]`，表头统一 `12px font-semibold text-secondary`）。
   - 统一 `components/ui/Button.tsx` 变体为 5 种标准态：`primary`（Digital Red 实心）、`secondary`（白底浅灰框炭灰字）、`ghost`、`danger-outline`（淡红框深红字）、`success`（克制深绿 `#0F8A5F`），移除 `components/ToolbarButton.tsx` 并将调用处替换为 `Button`。
   - 清理 `components/ui/Badge.tsx` 中的 `slate` 与 `#EEF5FF` 蓝底，改用上述克制语义色（低饱和柔底 + 6px 状态圆点，无粗边框）；删除 `pages/approval/ApprovalUi.tsx` 中重复声明的 `StatusBadge / FilterField / SelectField / TableHeaderCell`，全站复用统一组件。
   - 新增统一 `components/ui/ConfirmDialog.tsx`（带清晰遮罩与焦点管理），替换全站所有原生 `window.confirm`。

4. **建立金融级表格排印规范（新建 `components/ui/TableCells.tsx`）**：
   - `NumericCell`：强制 `tabular-nums text-right whitespace-nowrap`，默认按业务标准小数位展示（如 2 位或 4 位），若原始字符串精度更长则悬停 Tooltip 展示完整原值，彻底消除 12 位浮点噪音与小数折行。
   - `CodeCell`：等宽字体 `font-mono text-[12px]`，配合合理列宽与 `whitespace-nowrap`（或单行 `truncate` + Tooltip），彻底移除导致单词/编号腰斩（如 `Commentar/y`、`005/95`）的 `overflow-wrap: anywhere`。
   - 全站表格正文接入上述规范，表体分割线统一为极轻的 `1px solid #EEF0F3`，增大行呼吸感（行高 `40px–44px`）。

### 验收标准
- `frontend/src` 内不再存在与 `--aia-*` 冲突的写死 `slate` / `#16A34A` / `#DC2626` / `#FACC15` / `#004CC2` 色值；
- 运行 `npx tsc --noEmit` 与 `npm run build` 零报错；
- 列出所有改动文件与视觉自查结果。
```

---

## Prompt 2（Phase 2）：高频核心页布局与交互重构（紧扣真实业务规则）

```markdown
基于 Phase 1 统一后的 AIA Qi Token 与基础组件，现在对 5 个高频业务页面进行布局与交互重构。请严格保持所有后端接口契约、权限校验与业务状态机不变，重点解决视口浪费、信息过载与交互摩擦。

### 1. Review & Approval（`pages/ApprovalPage.tsx`、`trend-check/components/TrendApprovalTab.tsx`）
- **全宽工作队列 + 右侧 Slide-over Detail Drawer**：
  - 默认隐藏右侧空置的 `Trend Check Details` 占位框，让 `Trend Check Work Queue` 占满 100% 宽度，消除横向滚动条与列截断。
  - 点击任意行或 `Details` 时，从右侧滑出 `460px` 宽的 Detail Drawer（保留现有懒加载 + `requestId` 防竞态逻辑）；在 Drawer 顶栏保留一个轻量 `Pin Split` 按钮，供需要左右对照的用户切回可拖拽分栏模式（沿用 `sessionStorage` 记忆）。
- **紧凑并行进度条（诚实还原 GO 状态机）**：
  - 现有 3 行纯文本 `Round 1 / 2 / 3` 导致行高过高且误导为串行。请重构为**单行紧凑并行进度指示器**：将并行的 `R1`、`R2` 放在同一轻分组中，公司级表单在右侧用轻箭头连接 `R3`，用克制的语义小图标/圆点表达 `APPROVED / PENDING / REJECTED / NOT_STARTED`，将单行高度压至 `~52px`。
- **优化 GO“全选才可操作”体验（不改 `goApprovalTargets()` 硬约束）**：
  - 平时**隐藏**底部常驻的 `Approval Action` 大框与置灰的驳回理由输入框，把 ~220px 垂直空间还给表格。
  - 在队列上方加一条极简的上下文提示条：当 `go && !allEligibleSelected` 时，清晰说明当前筛选范围内共有 N 条待处理表单，并提供一键 **`Select all N actionable`** 按钮。
  - 仅当有选中项时，底部浮现深炭灰（`#1A1F24`）悬浮操作条，展示选中进度与克制按钮组（`Release` / `Reject` / `Approve`）；点击 `Reject` 时弹出聚焦的 `RejectReasonDialog` 填写必填理由，不再常驻占位。

### 2. GO Threshold Setting（`pages/GoThresholdSettingPage.tsx`）
- **去“方框汤”静默电子表格编辑态**：
  - 单元格静止态隐藏 `<input>` / `<select>` 边框与下拉箭头，呈现清爽纯表格观感；仅在 `:hover` / `:focus` 时浮现清晰 1px 边界；保持 `absolute / na / text` 时 `threshold` 只读规则与 `threshold-setting/validation.ts` 校验不变。
  - 修改过的单元格展示极淡琥珀底色 + 左上角 `6px` 三角脏标记；连续重复的 `Form`、`Description Level 1` 文字自动降为浅灰弱化，突出 `Description Level 2` 与参数列。
- **按需浮现的保存条 + 草稿 Key 加固**：
  - 移除 `0 changed cells` 时的常驻黄色 `Unsaved changes` 横幅；改为仅在 `changedCells > 0` 时底部浮现悬浮保存条（`N unsaved changes` + `Discard`（走 `ConfirmDialog`）+ `Update Threshold` 主按钮）。
  - 将 `drafts` 的 key 从易错位的行下标 `"{tab}:{rowIndex}:{columnKey}"` 升级为稳定业务主键，并为分页切换补齐未保存离开确认守卫。

### 3. Source Integration（`pages/SourceIntegrationPage.tsx`）
- 标题修正为与侧栏一致的 `Source Integration`。
- 右侧取消 `Integration History / Error Log / Exception Log` 三表垂直叠放导致的嵌套滚动条：改为顶部 4 张极简 KPI 统计条 + 下方 **Segmented Tabs** 切换三张表，使每张表独享整屏高度（左侧 `FileUploadPanel` 可折叠或收为抽屉/弹窗以进一步扩大右侧数据视口）。
- 为 `Error Log` 增加纯前端容错解析器：保留 `Raw` 原文切换按钮，默认自动过滤值为空数组 `[]` 的字段，仅将非空报错项渲染为清晰可读的语义条目。

### 4. Control Check & Consistency Check（`pages/ControlCheckPage.tsx`、`pages/ConsistencyCheckPage.tsx`）
- 将 `Control Issue` / `Consistency Issue` 下拉框升级为直观的轻量分段筛选器（`All` / `Issue` / `Pass`）。
- `Control Check`：`Applicable BU` 按分号拆分展示前 2 个浅灰 Tag + `+N` Tooltip；全面套用 Phase 1 的 `NumericCell` 与 `CodeCell`。
- `Consistency Check`：增加双期轻分组表头（`Prior` | `Current`）；在不改后端接口前提下，前端对可解析数值安全计算并新增 **`Variance (Δ)`** 列（不可解析时展示 `—`）；对 `priorVariable` 与 `currentVariable` 的差异词段做柔和底色微高亮，方便快速比对。

### 验收标准
- GO 审批、Threshold 校验/轮询、Control/Consistency 筛选与翻页功能全部完整保留；
- 无横向意外截断、无嵌套多滚动条、无空面板大面积占位；
- 运行 `npx tsc --noEmit` 与 `npm run build` 验证通过。
```

---

## Prompt 3（Phase 3）：全局状态解耦、表单面板抽离与巨型组件重构

```markdown
在 Phase 1–2 完成视觉与高频页面重构后，现在执行 Phase 3 底层前端架构治理，重点消除跨页状态丢失、Sidebar 耦合与巨型页面技术债。

### 1. 全局上下文收口与顶部精简 Context Bar
- 升级 `contexts/FilterContext.tsx`：将 `hooks/useOrgScope.ts` 中的 `Company / Entity` 状态纳入 `FilterContext`，采用与 `useSharedQuarter` 一致的持久化策略（URL Search Params 优先 > 按用户隔离的 `sessionStorage` > 默认值），彻底解决切换页面时 Company / Entity 丢失的问题。
- 在 App Shell 顶部抽离统一的 48px 轻量 `<GlobalContextBar />`（左侧页面标题/面包屑，右侧紧凑的 `Company · Entity · Period` 切换器与页面主动作按钮），逐页移除 Control / Consistency / Trend / Threshold / Approval / Source Integration 中重复手写的顶部公共筛选栏代码。

### 2. 彻底解耦 Sidebar 与 Form Selector
- 移除 `contexts/SidebarContext.tsx` 中的 `subNav` 配置与注入逻辑，让全局 `SidebarNav` 回归纯粹的路由导航，彻底消除页面重渲染牵连侧栏重绘以及收起侧栏后表单列表消失的问题。
- 新建独立可复用的工作区组件 `components/WorkspaceFormPanel.tsx`（含正常中文 IME 输入防抖搜索、自动滚动选中项到可视区、必填缺失徽标、以及一键折叠为顶部 `Form Switcher` 下拉 + 上/下表单快捷切换按钮）。
- 将 `TrendCheckPage`、`ThresholdManagementPage`、`GoThresholdSettingPage`（仅 settings Tab）、`AccessEditorPage` 的表单选择全部迁移至 `<WorkspaceFormPanel />`。

### 3. Trend Matrix 体验升级（`trend-check/components/TrendMatrixTable.tsx`）
- 优化折叠后的 `CommentColumnHeader`：移除突兀的 `writingMode: "vertical-rl"` 竖排样式，改为整洁的窄折叠轨道（清晰展开图标 + 横向简标 `QoQ` / `YoY` + 评论数提示）。
- 将 `trendDisplayColumnFilter` 的列组显隐选择持久化到 `localStorage`，在表格顶部以简洁切换控件呈现；为左右冻结列增加横向滚动时的柔和边缘阴影。

### 4. 路由守卫与 `AccessEditorPage.tsx`（2131 行）收口
- 评估将 `BrowserRouter` 升级为 `createBrowserRouter` + `RouterProvider`（或提供轻量导航拦截），结合 `beforeunload` 为 `GoThresholdSettingPage` 与 `AccessEditorPage` 补齐未保存离开守卫（使用 `ConfirmDialog`）。
- 对 `pages/AccessEditorPage.tsx` 进行视觉统一与职责拆分：
  - 接入统一 `PageHeader`、`Button`、`StatusBadge`、`JobStatusBanner`、`EmptyStateText`，清除 12 处写死 hex；
  - 将内部 ~40 个 `useState` 按职责拆分为 `useAdjustmentData`、`useAdjustmentDrafts`（合并单表与多表 diff/保存逻辑，并用 `useRef` 修复 `submit()` 闭包读取过期 `rows` 的隐患）与 `AdjustmentBottomPanel`；
  - 提交作业后复用 GO 后台作业状态跟踪模式，不再提交后失联。

### 验收标准
- 切换 5 个核心页面时 `Company / Entity / Quarter` 无缝保留；
- 收起全局 Sidebar 至 `56px` 时，Trend / Threshold / Manual Adjustment 依然可以顺畅切换表单；
- `npx tsc --noEmit`、`npm run build` 全部通过，并提供改造前后组件依赖变化说明。
```
