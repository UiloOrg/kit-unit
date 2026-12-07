响应式单位转换：桌面保持 `px`，移动端转换为 `rem`，用于 template / script 中的内联样式。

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
