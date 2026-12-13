import { test, expect } from '@playwright/test';
const fakeResponse = require('../resources/eventsResponse.json');

test('Events hub network interception ', async ({ page }) => {
  await page.goto("https://eventhub.rahulshettyacademy.com/");
  await page.getByPlaceholder("you@email.com").fill("m.aamer436b@gmail.com");
  await page.getByPlaceholder("••••••").fill("Rahulshetty@1234");
  await page.locator("text=Sign In").last().click();
  await page.route("https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12",
        async route=>{
            const response=await route.fetch();
            await route.fulfill({response,json: fakeResponse});
    })
  await page.getByRole("link",{name:'Events'}).first().click();
  await expect(page.getByText("Your sandbox holds up to 9 bookings and you can create up to 6 custom events. When either limit is reached, the oldest entry is automatically replaced.")).toBeVisible();

})