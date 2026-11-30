const {test,expect,request} =require('@playwright/test');
const loginPayload={userEmail:"m.aamer436b@gmail.com",userPassword:"Rahulshetty@1234"};
const orderPayload={orders:[{country:"India",productOrderedId:"6960ea76c941646b7a8b3dd5"},{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;

test.beforeAll( async()=>{
    const apiContext = await request.newContext();
    const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginPayload
        }
    );
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson=await loginResponse.json();
    token=loginResponseJson.token;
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
    orderId=orderResponseJson.orders[0];
    console.log("orderid "+orderId)

});

test.beforeEach( ()=>{
//
});
test("API test",async({page})=>{
    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value)
    },token);
    await page.goto("https://rahulshettyacademy.com/client");
    const myOrders=page.getByRole("button",{name:"ORDERS"});
    const ordersList=page.locator("tbody tr th");
    await myOrders.click();
    const result=await ordersList.filter({hasText:orderId}).isVisible();
    console.log("result "+result)


});