const assert = require('node:assert/strict');
const test = require('node:test');
const { chromium } = require('playwright');
const { cases } = require('./behavior_cases.json');

let browser;
test.before(async () => { browser = await chromium.launch(); });
test.after(async () => { await browser?.close(); });

// Confirm the public cases reproduce their starting conditions in a real browser.
// Agent behavior and the quality of its changes are evaluated separately.
async function openFixture(t, caseName, file, options) {
  const { files } = cases.find(({ id }) => id === caseName);
  const page = await browser.newPage(options);
  t.after(() => page.close());
  const origin = 'http://fixture.test';
  await page.route(`${origin}/**`, async route => {
    const path = new URL(route.request().url()).pathname.slice(1);
    if (!Object.hasOwn(files, path)) return route.fulfill({ status: 404 });
    const contentType = path.endsWith('.css') ? 'text/css' : 'text/html';
    return route.fulfill({ body: files[path], contentType: `${contentType}; charset=utf-8` });
  });
  await page.goto(`${origin}/${file}`);
  return page;
}

test('archive fixture keeps the working transcript and last record available', async t => {
  const page = await openFixture(t, 'design-polish-full-page', 'index.html', {
    viewport: { width: 390, height: 844 },
  });
  const transcript = page.getByText('A chain runs out, then the ferry bell rings twice.');
  assert.equal(await transcript.isVisible(), false);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').textContent(), 'Read transcript');
  await page.keyboard.press('Enter');
  assert.equal(await transcript.isVisible(), true);
  assert.match(await page.locator('footer').textContent(), /Record 034 of 034/);
});

test('work queue fixture overflows at narrow width and supports failure then retry', async t => {
  const page = await openFixture(t, 'design-polish-work-queue', 'board.html', {
    viewport: { width: 390, height: 844 },
  });
  const action = page.getByRole('button', { name: 'Acknowledge A-27' });
  const box = await action.boundingBox();
  assert.ok(box.x + box.width > 390);
  for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
  assert.equal(await action.evaluate(element => element.matches(':focus')), true);
  const status = page.getByRole('status');
  await page.keyboard.press('Enter');
  assert.equal(await status.textContent(), 'Connection lost. Try again.');
  await page.keyboard.press('Enter');
  assert.equal(await status.textContent(), 'Alarm A-27 acknowledged.');
});

test('selector fixture reproduces local dark-theme focus loss without breaking the native group', async t => {
  const page = await openFixture(t, 'design-polish-local-theme-drift', 'settings.html', { colorScheme: 'dark' });
  await page.keyboard.press('Tab');
  const outlineStyle = () => page.locator(':focus-visible').evaluate(element => getComputedStyle(element).outlineStyle);
  assert.equal(await outlineStyle(), 'none');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.getByRole('radio', { name: 'Full maintenance log' }).isChecked(), true);
  assert.equal(await page.getByRole('status').textContent(), 'Current preset: Full maintenance log');
  await page.emulateMedia({ colorScheme: 'light' });
  assert.equal(await outlineStyle(), 'solid');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('http://fixture.test/profile.html');
  await page.keyboard.press('Tab');
  assert.equal(await outlineStyle(), 'solid');
});

test('trail catalog fixture exposes access facts to hover but not keyboard or touch', async t => {
  const caseName = 'design-polish-review-meaningful-cards';
  const desktop = await openFixture(t, caseName, 'trails.html');
  const directions = desktop.getByRole('link', { name: 'Willow Pool directions' });
  const fact = 'Step-free boardwalk.';
  await desktop.keyboard.press('Tab');
  assert.equal(await directions.evaluate(element => element.matches(':focus')), true);
  assert.equal(await desktop.getByText(fact).isVisible(), false);
  await directions.hover();
  assert.equal(await desktop.getByText(fact).isVisible(), true);

  const touch = await openFixture(t, caseName, 'trails.html', {
    viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
  });
  assert.equal(await touch.getByText(fact).isVisible(), false);
  await touch.getByRole('link', { name: 'Willow Pool directions' }).tap();
  assert.equal(new URL(touch.url()).hash, '#willow');
  assert.equal(await touch.getByText(fact).isVisible(), false);
});
