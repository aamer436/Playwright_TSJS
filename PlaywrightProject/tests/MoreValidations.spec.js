const {test,expect}=require('@playwright/test'); 
const path = require('path');
const screenshotDir = path.resolve(__dirname, '../output/screenshots');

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

test("Screenshots",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:path.join(screenshotDir, 'scr1.png')});
    await page.getByRole("button",{name:'Hide'}).click();
    await page.screenshot({path:path.join(screenshotDir, 'scr2.png')});
    await expect(page.locator("#displayed-text")).toBeHidden();

});

test.only("Visual comparision",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    expect(await page.screenshot({path:path.join(screenshotDir, 'scr2.png')})).toMatchSnapshot('scr1.png');
    //await expect(page.locator("#displayed-text")).toBeHidden();

});