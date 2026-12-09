/** 设计稿像素值，支持数字或带 `px` 的字符串。 */
export type DesignSize = number | `${number}px`;

/** 字号换算选项。 */
export interface FontUnitOptions {
  /** 自定义根字号；传入时按 rem 换算，未传入时走 `--uilo-font-unit`。 */
  rootFontSize?: number;
  /** 自定义根字号分支的 rem 小数位，默认 4。 */
  precision?: number;
}

/** 兼容旧签名；`mobile` 已不再影响布局单位。 */
export interface UnitOptions extends FontUnitOptions {
  /** @deprecated 布局尺寸始终输出 px，不再按移动端转换。 */
  mobile?: boolean;
}

const DEFAULT_PRECISION = 4;
const PX_VALUE = /^(-?\d+(?:\.\d+)?)px$/;

/** 把设计稿值解析为像素数。 */
export const parsePx = (value: DesignSize): number => {
  if (typeof value === 'number') return value;
  const match = PX_VALUE.exec(value.trim());
  if (!match) throw new TypeError(`Invalid px value: ${value}`);
  return Number.parseFloat(match[1] ?? '');
};

/**
 * 当前是否为触屏环境。
 * 文档站预览通过 `html[data-uilo-touch]` 模拟触屏；`data-uilo-mobile="off"` 可显式关闭。
 * 仅用于交互行为判断，不再参与布局单位换算。
 */
export const isMobileUnitMode = (): boolean => {
  if (typeof document === 'undefined') return false;
  const root = document.documentElement;
  if (root.dataset.uiloMobile === 'off') return false;
  if (root.hasAttribute('data-uilo-touch')) return true;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(pointer: coarse)').matches;
};

/**
 * 布局尺寸转换为当前响应式方案的布局单位表达式。
 * @param value 设计稿像素值。
 * @deprecated 使用 `px()`；保留本函数仅为 0.x 迁移兼容。
 */
export const toUnit = (value: DesignSize): string => px(value);

/**
 * 布局尺寸转换为 `calc(n * var(--uilo-unit))`。
 * `--uilo-unit` 默认 1px，只做布局设计单位，不随根字号或触屏模式缩放。
 * @param value 设计稿像素值。
 * @example
 * `<div :style="{ width: px(320), padding: px(16) }" />`
 */
export const px = (value: DesignSize): string => `calc(${parsePx(value)} * var(--uilo-unit))`;

/**
 * 字号转换为 `calc(n * var(--uilo-font-unit))`，跟随用户字体设置。
 * 传入 `rootFontSize` 时按该根字号输出 `rem`；组件样式优先使用 `--uilo-font-*` token。
 * @param value 设计稿像素值。
 * @param options 自定义根字号与 rem 精度。
 */
export const toFontUnit = (value: DesignSize, options: FontUnitOptions = {}): string => {
  const pixels = parsePx(value);
  if (options.rootFontSize === undefined) {
    return `calc(${pixels} * var(--uilo-font-unit))`;
  }
  const rootFontSize = options.rootFontSize;
  if (rootFontSize <= 0) throw new RangeError('rootFontSize must be greater than 0');
  const precision = options.precision ?? DEFAULT_PRECISION;
  const rem = Number((pixels / rootFontSize).toFixed(precision));
  return `${rem}rem`;
};
