
const base = require('@playwright/test');
const {request}=require('@playwright/test')
const loginPayload={userEmail:"m.aamer436b@gmail.com",userPassword:"Rahulshetty@1234"};
const orderPayload={orders:[{country:"India",productOrderedId:"6960ea76c941646b7a8b3dd5"},{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
exports.customtest = base.test.extend({
    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://rahulshettyacademy.com/client");

        const userName = page.locator('#userEmail');
        const password = page.locator('[id="userPassword"]');
        const loginBtn = page.locator('[value="Login"]');

        await userName.fill("m.aamer436b@gmail.com");
        await password.fill("Rahulshetty@1234");
        await loginBtn.click();

        await page.waitForLoadState('networkidle');

        await use(page);
        // tear down
        //await context.close();
    },
    createOrder: async({},use)=>{
        const apiContext = await request.newContext();
            const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data: loginPayload
                }
            );
            const loginResponseJson=await loginResponse.json();
            const token=loginResponseJson.token;
            console.log("token value "+token);
        
            const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                    {
                        data:orderPayload,
                        headers:{
                            'Authorization':token,
                            'Content-type':'application/json'
                        }
                    });
            const orderResponseJson=await orderResponse.json();
            const orderId=orderResponseJson.orders[0];
            console.log("orderid "+orderId)
            //await use(orderId);
            await use({token,orderId}); //return multiple values from fixture
    },

    testDataForOrder: {
        productName: 'ADIDAS ORIGINAL',
        userEmail:'m.aamer436b@gmail.com',
        userPassword:'Rahulshetty@1234'
    }
})