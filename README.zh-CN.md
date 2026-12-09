# 响应式单位 @uilo/kit-unit

[English](https://github.com/UiloOrg/kit-unit/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

响应式单位转换：桌面保持 `px`，移动端转换为 `rem`，用于 template / script 中的内联样式。

- 分类：前端函数
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-unit](https://github.com/UiloOrg/kit-unit)
- 文档：[uilo.dev/zh-CN/components/kit-unit](https://uilo.dev/zh-CN/components/kit-unit)

## 安装

```bash
pnpm add @uilo/kit-unit
```

## 示例

```vue
<script setup lang="ts">
import { px, toUnit } from '@uilo/kit-unit';

const style = {
  width: px(320),
  padding: px(16),
};

const desktop = toUnit(320, { mobile: false });
const mobile = toUnit(320, { mobile: true });
</script>

<template>
  <div class="unit-demo" :style="style">
    <p class="unit-demo__title">px(320) → {{ px(320) }}</p>
    <p class="unit-demo__row">桌面 {{ desktop }}</p>
    <p class="unit-demo__row">移动 {{ mobile }}</p>
  </div>
</template>

<style scoped>
.unit-demo {
  box-sizing: border-box;
  max-width: 100%;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.unit-demo__title {
  margin: 0 0 var(--uilo-space-2);
  font-weight: var(--uilo-font-weight-semibold);
}

.unit-demo__row {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## 使用

```ts
import { px } from '@uilo/kit-unit';

const style = { width: px(320), padding: px(16) };
```

```html
<template>
  <div :style="{ width: px(320), padding: px(16) }">内容</div>
</template>
```

- 桌面（`pointer: fine`）输出 `320px`、`16px`。
- 触屏（`pointer: coarse`）或文档站预览（`html[data-uilo-touch]`）输出 `20rem`、`1rem`。
- 默认根字号固定 16；应用需要不同基准时传 `{ rootFontSize }`。
- SSR 与非浏览器环境按桌面处理；`data-uilo-mobile="off"` 可显式关闭移动端转换。
- 只转换内联样式中的设计稿尺寸；组件样式仍使用 `--uilo-*` token，不使用本函数。
- ESLint `uilo/no-inline-px` 会拦截 `.vue` 中内联样式的非零 px，`0px`、token fallback 与组件 props 默认值除外。

## API

### 函数

#### `parsePx`

```ts
parsePx(value: DesignSize): number
```

把设计稿值解析为像素数。

| 参数    | 类型         | 默认值 | 说明 |
| ------- | ------------ | ------ | ---- |
| `value` | `DesignSize` | —      | —    |

**返回值**：`number`

#### `isMobileUnitMode`

```ts
isMobileUnitMode(): boolean
```

当前是否使用移动端单位。
文档站预览通过 `html[data-uilo-touch]` 模拟触屏；`data-uilo-mobile="off"` 可显式关闭。

**返回值**：`boolean`

#### `toUnit`

```ts
toUnit(value: DesignSize, options?: UnitOptions): string
```

把设计稿像素转换为当前端可用的长度单位。
桌面保持 `px`，移动端转换为 `rem`；SSR 默认按桌面处理。

| 参数       | 类型          | 默认值 | 说明               |
| ---------- | ------------- | ------ | ------------------ |
| `value`    | `DesignSize`  | —      | 设计稿像素值。     |
| `options?` | `UnitOptions` | `{}`   | 模式与根字号覆盖。 |

**返回值**：`string`

#### `px`

```ts
px(value: DesignSize, options?: UnitOptions): string
```

内联样式使用的响应式 px：桌面 `px`、移动端 `rem`。

**示例**：

`<div :style="{ width: px(320), padding: px(16) }" />`

| 参数       | 类型          | 默认值 | 说明               |
| ---------- | ------------- | ------ | ------------------ |
| `value`    | `DesignSize`  | —      | 设计稿像素值。     |
| `options?` | `UnitOptions` | `{}`   | 模式与根字号覆盖。 |

**返回值**：`string`

### 类型定义

#### `DesignSize`

设计稿像素值，支持数字或带 `px` 的字符串。

```ts
number | `${number}px`;
```

#### `UnitOptions`

单位转换选项。

| 字段            | 类型      | 默认值 | 说明                                       |
| --------------- | --------- | ------ | ------------------------------------------ |
| `mobile?`       | `boolean` | `—`    | 强制使用移动端单位；不传时按运行环境判断。 |
| `rootFontSize?` | `number`  | `—`    | rem 的根字号，默认 16。                    |
| `precision?`    | `number`  | `—`    | rem 保留的小数位，默认 4。                 |
