import { describe, expect, it } from 'vitest';

import { isMobileUnitMode, parsePx, px, toFontUnit, toUnit } from '../src';

describe('parsePx', () => {
  it('解析数字与 px 字符串', () => {
    expect(parsePx(16)).toBe(16);
    expect(parsePx('16px')).toBe(16);
    expect(parsePx('34px')).toBe(34);
  });

  it('拒绝非法单位', () => {
    expect(() => parsePx('16rem')).toThrow(TypeError);
  });
});

describe('px / toUnit', () => {
  it('布局尺寸输出 --uilo-unit 表达式', () => {
    expect(px(320)).toBe('calc(320 * var(--uilo-unit))');
    expect(px('16px')).toBe('calc(16 * var(--uilo-unit))');
    expect(toUnit(320)).toBe('calc(320 * var(--uilo-unit))');
  });

  it('触屏环境不改变布局单位', () => {
    const root = document.documentElement;
    root.dataset.uiloTouch = 'true';
    expect(px(320)).toBe('calc(320 * var(--uilo-unit))');
    root.dataset.uiloMobile = 'off';
    expect(px(320)).toBe('calc(320 * var(--uilo-unit))');
    delete root.dataset.uiloTouch;
    delete root.dataset.uiloMobile;
  });
});

describe('toFontUnit', () => {
  it('默认输出 --uilo-font-unit 表达式', () => {
    expect(toFontUnit(16)).toBe('calc(16 * var(--uilo-font-unit))');
    expect(toFontUnit(14)).toBe('calc(14 * var(--uilo-font-unit))');
  });

  it('支持自定义根字号与精度', () => {
    expect(toFontUnit(16, { rootFontSize: 20 })).toBe('0.8rem');
    expect(toFontUnit(10, { rootFontSize: 3 })).toBe('3.3333rem');
  });

  it('非法根字号报错', () => {
    expect(() => toFontUnit(16, { rootFontSize: 0 })).toThrow(RangeError);
  });
});

describe('isMobileUnitMode', () => {
  it('data-uilo-touch 按属性存在判断，data-uilo-mobile=off 可关闭', () => {
    const root = document.documentElement;
    root.dataset.uiloTouch = 'true';
    expect(isMobileUnitMode()).toBe(true);
    root.dataset.uiloMobile = 'off';
    expect(isMobileUnitMode()).toBe(false);
    delete root.dataset.uiloTouch;
    delete root.dataset.uiloMobile;
  });
});
