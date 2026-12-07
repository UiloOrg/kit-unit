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
