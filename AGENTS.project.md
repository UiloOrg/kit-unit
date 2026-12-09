# @uilo/kit-unit — functions 子项目规则

> 共用规则：`docs/agents/AGENTS.md`；前端共享规则：`docs/agents/frontend/`。
> 本文件只写本包的定位、命令与差异，不复制通用规则。

## 定位

- 包名：`@uilo/kit-unit`，分类：`functions`
- 能力：布局尺寸统一输出 `px`（`px()` / `toUnit()`）；字号用 `toFontUnit()` 输出 `rem`，跟随用户字体设置；`isMobileUnitMode()` 仅用于交互行为判断。
- 不处理布局断点、主题与组件样式；组件样式仍使用 `--uilo-*` token。

## 命令

- `pnpm build`、`pnpm typecheck`、`pnpm test`、`pnpm lint`、`pnpm format:check`。
- 全量门禁：`pnpm ci`；规则校验：`pnpm test:rules`。

## 独立开发

- 本包不依赖父仓：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint` 均可单独执行。
- 依赖从 `http://localhost:4873` 的 `@uilo` scope 安装；认证走 CI 的 `UILO_REGISTRY_TOKEN` 或用户级 `~/.npmrc`。

## 强制

- 测试放 `tests/`，使用 Vitest Browser Mode，禁止 jsdom。
- 公共 API 必须有 TSDoc 与测试；不引入平台运行时或直接请求。
- 组件样式优先用 `--uilo-font-*` token；不得用 JS 监听 resize 改根字号，也不得把布局尺寸转 rem。

## 规则加载（必读）

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）。
