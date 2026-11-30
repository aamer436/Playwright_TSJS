const {test,expect}=require('@playwright/test'); 

test("Some more functions",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    //await page.goto("https://www.google.com");
    //await page.goBack();
    //await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.getByRole("button",{name:'Hide'}).click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    //javascript popup - which do not have html, displayed at browser level
    page.on('dialog',dialog=>dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    //FRAMES
    const framesPage=page.frameLocator("#courses-iframe")
    await framesPage.locator("li [href='lifetime-access']:visible").click();
    const result=await framesPage.locator(".text h2").textContent();
    console.log("number of subscribers "+result.split(" ")[1]);

});