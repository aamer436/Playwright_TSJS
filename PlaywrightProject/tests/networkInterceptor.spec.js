const {customtest}=require('../utils/fixtures.js')
const fakePayLoad = {data:[], message:"No Orders"};


customtest("Network Interception",async({authenticatedPage})=>{
    //authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{
            const response=await route.fetch();
            await route.fulfill({response,json: fakePayLoad});
    })
    await authenticatedPage.getByRole("button",{name:"ORDERS"}).click();
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log("data "+await authenticatedPage.locator(".mt-4").textContent());
})