/** 设计稿像素值，支持数字或带 `px` 的字符串。 */
export type DesignSize = number | `${number}px`;

/** 单位转换选项。 */
export interface UnitOptions {
  /** 强制使用移动端单位；不传时按运行环境判断。 */
  mobile?: boolean;
  /** rem 的根字号，默认 16。 */
  rootFontSize?: number;
  /** rem 保留的小数位，默认 4。 */
  precision?: number;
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
 * 当前是否使用移动端单位。
 * 文档站预览通过 `html[data-uilo-touch]` 模拟触屏；`data-uilo-mobile="off"` 可显式关闭。
 */
export const isMobileUnitMode = (): boolean => {
  if (typeof document === 'undefined') return false;
  const root = document.documentElement;
  if (root.dataset.uiloMobile === 'off') return false;
  if (root.dataset.uiloTouch === 'true') return true;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(pointer: coarse)').matches;
};

/**
 * 把设计稿像素转换为当前端可用的长度单位。
 * 桌面保持 `px`，移动端转换为 `rem`；SSR 默认按桌面处理。
 * @param value 设计稿像素值。
 * @param options 模式与根字号覆盖。
 */
export const toUnit = (value: DesignSize, options: UnitOptions = {}): string => {
  const pixels = parsePx(value);
  const mobile = options.mobile ?? isMobileUnitMode();
  if (!mobile) return `${pixels}px`;
  const rootFontSize = options.rootFontSize ?? DEFAULT_ROOT_FONT_SIZE;
  if (rootFontSize <= 0) throw new RangeError('rootFontSize must be greater than 0');
  const precision = options.precision ?? DEFAULT_PRECISION;
  const rem = Number((pixels / rootFontSize).toFixed(precision));
  return `${rem}rem`;
};

/**
 * 内联样式使用的响应式 px：桌面 `px`、移动端 `rem`。
 * @param value 设计稿像素值。
 * @param options 模式与根字号覆盖。
 * @example
 * `<div :style="{ width: px(320), padding: px(16) }" />`
 */
export const px = (value: DesignSize, options: UnitOptions = {}): string => toUnit(value, options);
