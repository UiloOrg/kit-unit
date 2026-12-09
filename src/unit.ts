/** 设计稿像素值，支持数字或带 `px` 的字符串。 */
export type DesignSize = number | `${number}px`;

/** 字号换算选项。 */
export interface FontUnitOptions {
  /** rem 的根字号，默认 16。 */
  rootFontSize?: number;
  /** rem 保留的小数位，默认 4。 */
  precision?: number;
}

/** 兼容旧签名；`mobile` 已不再影响布局单位。 */
export interface UnitOptions extends FontUnitOptions {
  /** @deprecated 布局尺寸始终输出 px，不再按移动端转换。 */
  mobile?: boolean;
}

const DEFAULT_ROOT_FONT_SIZE = 16;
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
 * 布局尺寸统一输出 `px`，不随根字号或触屏模式缩放。
 * @param value 设计稿像素值。
 * @deprecated 使用 `px()`；保留本函数仅为 0.x 迁移兼容。
 */
export const toUnit = (value: DesignSize): string => px(value);

/**
 * 内联布局样式使用的像素值：始终 `px`，不随根字号缩放。
 * @param value 设计稿像素值。
 * @example
 * `<div :style="{ width: px(320), padding: px(16) }" />`
 */
export const px = (value: DesignSize): string => `${parsePx(value)}px`;

/**
 * 把设计稿字号换算为 `rem`，让文字跟随用户字体设置。
 * 组件样式优先使用 `--uilo-font-*` token；本函数只用于内联字号与示例。
 * @param value 设计稿像素值。
 * @param options 根字号与精度覆盖。
 */
export const toFontUnit = (value: DesignSize, options: FontUnitOptions = {}): string => {
  const pixels = parsePx(value);
  const rootFontSize = options.rootFontSize ?? DEFAULT_ROOT_FONT_SIZE;
  if (rootFontSize <= 0) throw new RangeError('rootFontSize must be greater than 0');
  const precision = options.precision ?? DEFAULT_PRECISION;
  const rem = Number((pixels / rootFontSize).toFixed(precision));
  return `${rem}rem`;
};
