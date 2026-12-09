布局尺寸转换：布局始终输出 `px`，不随根字号或触屏模式缩放；字号用 `toFontUnit()` 输出 `rem`，跟随用户字体设置。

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

- 布局尺寸（*px）始终输出 `320px`、`16px`，不随根字号或触屏缩放。
- 字号用 `toFontUnit(14)` 输出 `0.875rem`，跟随浏览器默认字号/系统文字缩放；组件样式优先用 `--uilo-font-*` token。
- SSR 与非浏览器环境保持 `px`；`isMobileUnitMode()` 只用于交互行为判断，`data-uilo-mobile="off"` 可关闭。
- 只转换内联样式中的设计稿尺寸；组件样式仍使用 `--uilo-*` token，不使用本函数。
- ESLint `uilo/no-inline-px` 会拦截 `.vue` 中内联样式的非零 px，`0px`、token fallback 与组件 props 默认值除外。
