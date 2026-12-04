const {expect}=require('@playwright/test'); //these are fixtures = test, expect
const {customtest}=require('../utils/fixtures.js')

customtest("Network Intercept - modify request ",async ({authenticatedPage})=>{
    await authenticatedPage.getByRole("button",{name:'ORDERS'}).click();
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*"),
    async route=>{
        await route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b1305daf1e24e33a3e17cb5"});
    }
    await authenticatedPage.locator("button:has-text('View')").first().click();
    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();
})