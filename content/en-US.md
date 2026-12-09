Layout sizes stay in `px` and never scale with the root font size or touch mode; use `toFontUnit()` for `rem` typography that follows the user's font settings.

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

- Layout sizes always return `320px` and `16px`; they do not scale with the root font size or touch mode.
- `toFontUnit(14)` returns `0.875rem`, following browser default font size and OS text scaling; component styles should prefer `--uilo-font-*` tokens.
- SSR and non-browser environments keep `px`; `isMobileUnitMode()` is for behavior only, and `data-uilo-mobile="off"` disables it.
- Only use this for inline design sizes; component styles keep using `--uilo-*` tokens.
- ESLint `uilo/no-inline-px` rejects non-zero inline px in `.vue`; `0px`, token fallbacks, and component prop defaults are allowed.
