import { describe, expect, it } from 'vitest';

import { isMobileUnitMode, parsePx, px, toUnit } from '../src';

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

describe('toUnit', () => {
  it('桌面保持 px', () => {
    expect(toUnit(320, { mobile: false })).toBe('320px');
    expect(toUnit('16px', { mobile: false })).toBe('16px');
  });

  it('移动端转换为 rem', () => {
    expect(toUnit(320, { mobile: true })).toBe('20rem');
    expect(toUnit(34, { mobile: true })).toBe('2.125rem');
  });

  it('支持自定义根字号与精度', () => {
    expect(toUnit(320, { mobile: true, rootFontSize: 20 })).toBe('16rem');
    expect(toUnit(10, { mobile: true, rootFontSize: 3 })).toBe('3.3333rem');
  });

  it('非法根字号报错', () => {
    expect(() => toUnit(16, { mobile: true, rootFontSize: 0 })).toThrow(RangeError);
  });
});

describe('isMobileUnitMode', () => {
  it('data-uilo-touch 强制移动端，data-uilo-mobile=off 可关闭', () => {
    const root = document.documentElement;
    root.dataset.uiloTouch = 'true';
    expect(isMobileUnitMode()).toBe(true);
    expect(px(16)).toBe('1rem');
    root.dataset.uiloMobile = 'off';
    expect(isMobileUnitMode()).toBe(false);
    expect(px(16)).toBe('16px');
    delete root.dataset.uiloTouch;
    delete root.dataset.uiloMobile;
  });
});
