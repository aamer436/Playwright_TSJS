const {test,expect,request} =require('@playwright/test');
let webContext;

test.beforeAll( async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://aone-stage.aj-ex.com/');
    await page.getByRole('textbox', { name: 'Username or email' }).click();
    await page.getByRole('textbox', { name: 'Username or email' }).fill('cs_01');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Test@012345678');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext=await browser.newContext({storageState:'state.json'});

    //const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
      //      {
        //        data:orderPayload,
          //      headers:{
            //        'Authorization':token,
              //      'Content-type':'application/json'
                //}
            //});
    //const orderResponseJson=await orderResponse.json();
    //orderId=orderResponseJson.orders[0];
    //console.log("orderid "+orderId)

});

test.beforeEach( ()=>{
//
});
test("AONE API test",async()=>{
    const page=await webContext.newPage();

    await page.goto("https://aone-stage.aj-ex.com/");
    //await page.goto("https://aone-stage.aj-ex.com/");
    const rtoOption=page.getByRole("button",{name:"RTO"});
    rtoOption.click();
    await page.pause();


});