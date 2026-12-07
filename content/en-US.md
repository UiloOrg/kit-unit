Responsive unit conversion: keep `px` on desktop and switch to `rem` on mobile for inline styles in templates and scripts.

## Usage

```ts
import { px } from '@uilo/kit-unit';

const style = { width: px(320), padding: px(16) };
```

```html
<template>
  <div :style="{ width: px(320), padding: px(16) }">Content</div>
</template>
```

- Desktop (`pointer: fine`) returns `320px` and `16px`.
- Touch (`pointer: coarse`) or the docs preview (`html[data-uilo-touch]`) returns `20rem` and `1rem`.
- The root font size is fixed at 16 by default; pass `{ rootFontSize }` when the app uses a different base.
- SSR and non-browser environments use desktop units; `data-uilo-mobile="off"` disables the mobile conversion.
- Only use this for inline design sizes; component styles keep using `--uilo-*` tokens.
- ESLint `uilo/no-inline-px` rejects non-zero inline px in `.vue`; `0px`, token fallbacks, and component prop defaults are allowed.
