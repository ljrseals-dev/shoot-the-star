const { test, expect } = require('@playwright/test');
test('starts with full ammo and full red', async ({ page }) => {
  await page.goto('/'); await page.waitForFunction(() => window.__game);
  await page.click('#go');
  expect(await page.evaluate(() => window.__game.ammo)).toBe(450);
  expect(await page.evaluate(() => window.__game.remaining)).toBe(100);
});
test('holding fire uses BBs and removes red', async ({ page }) => {
  await page.goto('/'); await page.waitForFunction(() => window.__game);
  await page.click('#go');
  const v = page.viewportSize();
  await page.mouse.move(v.width / 2, v.height * 0.45);
  await page.mouse.down(); await page.waitForTimeout(1200); await page.mouse.up();
  expect(await page.evaluate(() => window.__game.ammo)).toBeLessThan(450);
  expect(await page.evaluate(() => window.__game.remaining)).toBeLessThan(100);
});
