
const base = require('@playwright/test');

exports.customtest = base.test.extend({
    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://rahulshettyacademy.com/client");

        const userName = page.locator('#userEmail');
        const password = page.locator('[id="userPassword"]');
        const loginBtn = page.locator('[value="Login"]');

        await userName.fill("your-email");
        await password.fill("your-password");
        await loginBtn.click();

        await page.waitForLoadState('networkidle');

        await use(page);

        //await context.close();
    }
})