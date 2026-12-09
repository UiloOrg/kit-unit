Converts incoming sizes for the current responsive plan: layout uses `calc(n * var(--uilo-unit))` (1px by default) and typography uses `calc(n * var(--uilo-font-unit))` (0.0625rem by default); touch mode never changes layout units.

## Usage

```ts
import { px, toFontUnit } from '@uilo/kit-unit';

const style = { width: px(320), padding: px(16) };
const font = toFontUnit(14);
```

```html
<template>
  <div :style="{ width: px(320), padding: px(16) }">Content</div>
</template>
```

- `px(320)` returns `calc(320 * var(--uilo-unit))`; `--uilo-unit` stays 1px and never scales with the root font size or touch mode.
- `toFontUnit(14)` returns `calc(14 * var(--uilo-font-unit))`, following user font settings; component styles should prefer `--uilo-font-*` tokens.
- Passing `rootFontSize` makes `toFontUnit()` return `rem` for that root; `isMobileUnitMode()` is for behavior only, and `data-uilo-mobile="off"` disables it.
- Only use this for inline design sizes; component styles keep using `--uilo-*` tokens.
- ESLint `uilo/no-inline-px` rejects non-zero inline px in `.vue`; `0px`, token fallbacks, and component prop defaults are allowed.
