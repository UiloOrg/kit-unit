# Responsive units @uilo/kit-unit

English | [简体中文](https://github.com/UiloOrg/kit-unit/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Responsive unit conversion: keep `px` on desktop and switch to `rem` on mobile for inline styles in templates and scripts.

- Category：Functions
- Since：0.1.0
- Repository：[UiloOrg/kit-unit](https://github.com/UiloOrg/kit-unit)
- Documentation：[uilo.dev/components/kit-unit](https://uilo.dev/components/kit-unit)

## Install

```bash
pnpm add @uilo/kit-unit
```

## Examples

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
    <p class="unit-demo__row">Desktop {{ desktop }}</p>
    <p class="unit-demo__row">Mobile {{ mobile }}</p>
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

## API

### Functions

#### `parsePx`

```ts
parsePx(value: DesignSize): number
```

| Parameter | Type         | Default | Description |
| --------- | ------------ | ------- | ----------- |
| `value`   | `DesignSize` | —       | —           |

**Returns**：`number`

#### `isMobileUnitMode`

```ts
isMobileUnitMode(): boolean
```

**Returns**：`boolean`

#### `toUnit`

```ts
toUnit(value: DesignSize, options?: UnitOptions): string
```

| Parameter  | Type          | Default | Description |
| ---------- | ------------- | ------- | ----------- |
| `value`    | `DesignSize`  | —       | —           |
| `options?` | `UnitOptions` | `{}`    | —           |

**Returns**：`string`

#### `px`

```ts
px(value: DesignSize, options?: UnitOptions): string
```

| Parameter  | Type          | Default | Description |
| ---------- | ------------- | ------- | ----------- |
| `value`    | `DesignSize`  | —       | —           |
| `options?` | `UnitOptions` | `{}`    | —           |

**Returns**：`string`

### Type definitions

#### `DesignSize`

```ts
number | `${number}px`;
```

#### `UnitOptions`

| Field           | Type      | Default | Description |
| --------------- | --------- | ------- | ----------- |
| `mobile?`       | `boolean` | `—`     | —           |
| `rootFontSize?` | `number`  | `—`     | —           |
| `precision?`    | `number`  | `—`     | —           |
