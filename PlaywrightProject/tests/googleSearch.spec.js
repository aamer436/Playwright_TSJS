const { test, expect } = require('@playwright/test');

class GoogleSearchPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('textarea[name="q"], input[name="q"]').first();
    this.firstResult = page.locator('a:has(h3)').first();
  }

  async open() {
    await this.page.goto('https://www.google.com');
  }

  async search(query) {
    await this.searchBox.fill(query);
    await this.searchBox.press('Enter');
    await expect(this.page).toHaveURL(/google\.com\/search/);
  }

  async getFirstResult() {
    const resultText = await this.firstResult.innerText();
    const url = resultText.match(/(?:https?:\/\/)?(?:www\.)?playwright\.dev(?:\/[^\s]*)?/i)?.[0];

    return {
      title: await this.firstResult.getByRole('heading', { level: 3 }).innerText(),
      url,
    };
  }
}

test('search Google for Playwright automation', async ({ page }, testInfo) => {
  const google = new GoogleSearchPage(page);

  await google.open();

  const pageTitle = await page.title();
  await expect(page).toHaveTitle('Google');

  await google.search('Playwright automation');

  if (await page.getByText(/Our systems have detected unusual traffic/i).count()) {
    testInfo.skip(true, 'Google presented an automated-traffic challenge instead of search results.');
  }

  await expect(google.firstResult.getByRole('heading', { level: 3 })).toBeVisible();
  const firstResult = await google.getFirstResult();
  expect(firstResult.title).toMatch(/Playwright/i);
  expect(firstResult.url).toMatch(/playwright\.dev/i);

  console.log(`Google page title: ${pageTitle}`);
  console.log(`First result: ${firstResult.title} (${firstResult.url})`);
});
