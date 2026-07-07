import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.calculator.net/bmi-calculator.html');
  await page.locator('#cage').click();
  await page.locator('#cage').fill('22');
  await page.locator('#cage').press('Enter');
  await page.locator('#cheightmeter').click();
  await page.locator('#cheightmeter').fill('181');
  await page.locator('#ckg').click();
  await page.locator('#ckg').fill('56');
  await page.getByRole('button', { name: 'Calculate' }).click();
});