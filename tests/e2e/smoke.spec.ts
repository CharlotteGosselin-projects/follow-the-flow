import { test, expect, openWith, openTab } from './fixtures.ts';

test('a first visit shows the welcome card and blocks all network access', async ({ page }) => {
  await openWith(page, {});
  await expect(page.locator('#summary')).toContainText('Welcome');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("connect-src 'none'");
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("form-action 'none'");
});

test('the welcome card leads to the calendar', async ({ page }) => {
  await openWith(page, {});
  await page.locator('#summary').getByRole('button', { name: 'calendar' }).click();
  await expect(page.locator('#calendar')).toBeVisible();
});

test('every card renders with a year of data', async ({ page }) => {
  const { yearOfData } = await import('../fixtures/states.ts');
  await openWith(page, yearOfData());
  await expect(page.locator('#summary')).toContainText('Cycle day');
  await openTab(page, 'patterns');
  await expect(page.locator('#forecast')).toContainText('Today');
  await expect(page.locator('#sleep-stats')).toContainText('Last 30 days');
  await openTab(page, 'recap');
  await expect(page.locator('#month-recap')).toContainText('October 2026 recap so far');
  await openTab(page, 'calendar');
  await expect(page.locator('#history table')).toBeVisible();
});
