import '../../../../commons/tokens/src/styles/tokens.css';
import { isMobileUnitMode, parsePx, px, toFontUnit, toUnit } from '@uilo/kit-unit';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Missing #app');

root.innerHTML = `
  <section id="unit-demo" class="demo">
    <h1>Unit</h1>
    <p class="demo__hint">在真实浏览器中验证 px、字号换算、触屏识别与视口/根字号变化。</p>
    <div class="demo__visuals">
      <div id="unit-layout-box" class="demo__box">layout</div>
      <div id="unit-font-token" class="demo__font">font token</div>
      <div id="unit-font-rem" class="demo__font">font rem</div>
      <div id="unit-font-custom" class="demo__font">font custom</div>
    </div>
    <button id="unit-run" type="button">运行单位场景</button>
    <pre id="unit-log" class="demo__log">ready</pre>
  </section>
`;

const log = document.querySelector<HTMLPreElement>('#unit-log');
const runButton = document.querySelector<HTMLButtonElement>('#unit-run');
const layoutBox = document.querySelector<HTMLElement>('#unit-layout-box');
const fontToken = document.querySelector<HTMLElement>('#unit-font-token');
const fontRem = document.querySelector<HTMLElement>('#unit-font-rem');
const fontCustom = document.querySelector<HTMLElement>('#unit-font-custom');
if (!log || !runButton || !layoutBox || !fontToken || !fontRem || !fontCustom) {
  throw new Error('Missing unit demo nodes');
}

const entries: string[] = [];
const record = (key: string, value: string): void => {
  entries.push(`${key}=${value}`);
  log.textContent = entries.join('\n');
};

const capture = async (work: () => unknown): Promise<string> => {
  try {
    await work();
    return 'no-error';
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

const withProperty = async <T>(
  target: object,
  key: PropertyKey,
  value: unknown,
  work: () => T | Promise<T>,
): Promise<T> => {
  const descriptor = Object.getOwnPropertyDescriptor(target, key);
  Object.defineProperty(target, key, { configurable: true, value });
  try {
    return await work();
  } finally {
    if (descriptor) Object.defineProperty(target, key, descriptor);
    else Reflect.deleteProperty(target, key);
  }
};

const recordParserScenarios = async (): Promise<void> => {
  record('parseNumber', String(parsePx(16)));
  record('parseString', String(parsePx(' 24.5px ')));
  record('parseInvalid', await capture(() => parsePx('16rem')));
};

const recordLayoutScenarios = (): void => {
  const layoutExpr = px(240);
  const unitExpr = toUnit('48px');
  layoutBox.style.width = layoutExpr;
  layoutBox.style.height = unitExpr;
  const boxRect = layoutBox.getBoundingClientRect();
  record('layoutExpressions', `${layoutExpr}|${unitExpr}`);
  record('layoutSize', `${boxRect.width}x${boxRect.height}`);
};

const recordFontScenarios = async (): Promise<void> => {
  const defaultFontExpr = toFontUnit(16);
  const customFontExpr = toFontUnit(16, { rootFontSize: 20 });
  const precisionFontExpr = toFontUnit(1, { rootFontSize: 3, precision: 2 });
  fontToken.style.fontSize = defaultFontExpr;
  fontRem.style.fontSize = customFontExpr;
  fontCustom.style.fontSize = precisionFontExpr;
  record('fontExpressions', `${defaultFontExpr}|${customFontExpr}|${precisionFontExpr}`);
  record(
    'fontSizes',
    `${getComputedStyle(fontToken).fontSize}|${getComputedStyle(fontRem).fontSize}`,
  );
  record('invalidRoot', await capture(() => toFontUnit(16, { rootFontSize: 0 })));
  record('negativeRoot', await capture(() => toFontUnit(16, { rootFontSize: -1 })));
};

const recordTouchScenarios = async (): Promise<void> => {
  const documentRoot = document.documentElement;
  delete documentRoot.dataset.uiloTouch;
  delete documentRoot.dataset.uiloMobile;
  const mediaMatches = window.matchMedia('(pointer: coarse)').matches;
  record('matchMediaConsistent', String(isMobileUnitMode() === mediaMatches));

  documentRoot.dataset.uiloTouch = 'true';
  record('touchMode', String(isMobileUnitMode()));
  documentRoot.dataset.uiloMobile = 'off';
  record('mobileOff', String(isMobileUnitMode()));
  delete documentRoot.dataset.uiloTouch;
  delete documentRoot.dataset.uiloMobile;

  await withProperty(window, 'matchMedia', undefined, () => {
    record('withoutMatchMedia', String(isMobileUnitMode()));
  });
};

const runScenarios = async (): Promise<void> => {
  const documentRoot = document.documentElement;
  record('viewport', `${window.innerWidth}x${window.innerHeight}`);
  record('rootFont', getComputedStyle(documentRoot).fontSize);
  await recordParserScenarios();
  recordLayoutScenarios();
  await recordFontScenarios();
  await recordTouchScenarios();
};

const runAll = async (): Promise<void> => {
  runButton.disabled = true;
  log.dataset.done = 'false';
  try {
    await runScenarios();
    log.dataset.done = 'true';
  } catch (error) {
    record('fatal', error instanceof Error ? error.message : String(error));
  } finally {
    runButton.disabled = false;
  }
};

runButton.addEventListener('click', () => {
  void runAll();
});
