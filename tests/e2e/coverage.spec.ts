import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('单位换算：px、字号、触屏识别与真实视口/根字号', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#unit-demo')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#unit-demo', kind: 'focus' });

  await page.evaluate(() => {
    document.documentElement.style.fontSize = '20px';
  });
  await page.locator('#unit-run').click();
  const log = page.locator('#unit-log');
  await expect(log).toHaveAttribute('data-done', 'true');
  await expect(log).toContainText('viewport=390x844');
  await expect(log).toContainText('rootFont=20px');
  await expect(log).toContainText('parseNumber=16');
  await expect(log).toContainText('parseString=24.5');
  await expect(log).toContainText('parseInvalid=Invalid px value: 16rem');
  await expect(log).toContainText(
    'layoutExpressions=calc(240 * var(--uilo-unit))|calc(48 * var(--uilo-unit))',
  );
  await expect(log).toContainText('layoutSize=240x48');
  await expect(log).toContainText(
    'fontExpressions=calc(16 * var(--uilo-font-unit))|0.8rem|0.33rem',
  );
  await expect(log).toContainText('fontSizes=20px|16px');
  await expect(log).toContainText('invalidRoot=rootFontSize must be greater than 0');
  await expect(log).toContainText('negativeRoot=rootFontSize must be greater than 0');
  await expect(log).toContainText('matchMediaConsistent=true');
  await expect(log).toContainText('touchMode=true');
  await expect(log).toContainText('mobileOff=false');
  await expect(log).toContainText('withoutMatchMedia=false');
  await captureStep(page, testInfo, '02-result', { selector: '#unit-log', kind: 'after' });

  expect(errors).toEqual([]);
});
