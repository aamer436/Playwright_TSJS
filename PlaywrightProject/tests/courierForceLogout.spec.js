const { test, expect } = require('@playwright/test');

class AoneOpsPage {
  constructor(page) {
    this.page = page;
  }

  async login(username, password) {
    await this.page.goto('https://aone-stage.aj-ex.com/');
    await this.page.getByRole('textbox', { name: 'Username or email' }).fill(username);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Sign In', exact: true }).click();
  }

  async openCouriers() {
    await this.page.getByText('OPS', { exact: true }).click();
    await this.page.getByRole('link', { name: 'Couriers', exact: true }).click();
  }

  async forceLogoutCourier(courierId) {
    const searchBox = this.page.getByRole('textbox', { name: /search/i }).first();
    await searchBox.fill(courierId);
    await searchBox.press('Enter');

    const courierRow = this.page.getByRole('row').filter({ hasText: courierId });
    await expect(courierRow).toHaveCount(1);

    await courierRow.getByRole('button', { name: 'Actions', exact: true }).click();
    const forceLogoutOption = this.page.getByText('Force Logout', { exact: true });
    await expect(forceLogoutOption).toBeVisible();
    await forceLogoutOption.click();
  }
}

test('force logout courier 31402', async ({ page }) => {
  const username ="3208" //process.env.AONE_USERNAME;
  const password ="Test@012345678" //process.env.AONE_PASSWORD;

  if (!username || !password) {
    throw new Error('Set AONE_USERNAME and AONE_PASSWORD before running this test.');
  }

  if (process.env.CONFIRM_FORCE_LOGOUT !== '31402') {
    throw new Error('Set CONFIRM_FORCE_LOGOUT=31402 to authorize this session-ending action.');
  }

  const aone = new AoneOpsPage(page);
  await aone.login(username, password);
  await aone.openCouriers();
  await aone.forceLogoutCourier('31402');
});
