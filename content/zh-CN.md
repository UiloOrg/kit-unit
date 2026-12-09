按当前响应式方案转换传入尺寸：布局输出 `calc(n * var(--uilo-unit))`（默认 1px），字号输出 `calc(n * var(--uilo-font-unit))`（默认 0.0625rem），不随触屏模式切换布局单位。

## 使用

```ts
import { px, toFontUnit } from '@uilo/kit-unit';

const style = { width: px(320), padding: px(16) };
const font = toFontUnit(14);
```

```html
<template>
  <div :style="{ width: px(320), padding: px(16) }">内容</div>
</template>
```

- 布局尺寸 `px(320)` 输出 `calc(320 * var(--uilo-unit))`，`--uilo-unit` 默认 1px，不随根字号或触屏缩放。
- 字号 `toFontUnit(14)` 输出 `calc(14 * var(--uilo-font-unit))`，跟随用户字体设置；组件样式优先用 `--uilo-font-*` token。
- 传入 `rootFontSize` 时 `toFontUnit()` 按该根字号输出 `rem`；`isMobileUnitMode()` 只用于交互行为判断，`data-uilo-mobile="off"` 可关闭。
- 只转换内联样式中的设计稿尺寸；组件样式仍使用 `--uilo-*` token，不使用本函数。
- ESLint `uilo/no-inline-px` 会拦截 `.vue` 中内联样式的非零 px，`0px`、token fallback 与组件 props 默认值除外。
