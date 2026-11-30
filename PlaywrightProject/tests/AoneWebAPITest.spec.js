const {test,expect,request} =require('@playwright/test');
const loginPayload={userEmail:"m.aamer436b@gmail.com",userPassword:"Rahulshetty@1234"};
const orderPayload={orders:[{country:"India",productOrderedId:"6960ea76c941646b7a8b3dd5"},{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;

test.beforeAll( async()=>{
    const apiContext = await request.newContext();
    const loginResponse=await apiContext.post("https://auth-stage.aj-ex.com/realms/aone-stage/protocol/openid-connect/token",
        {
            form: {'client_id':'aone-portal',
                'grant_type':'password',
                'username':'3208',
                'password':'Test@012345678'

            }
        }
    );
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson=await loginResponse.json();
    token=loginResponseJson.access_token;
    console.log("token value "+token);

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
test("AONE API test",async({page})=>{
    await page.addInitScript(value=>{
        window.sessionStorage.setItem('user_access_token',value)
    },token);
    await page.goto("https://aone-stage.aj-ex.com/");
    await page.goto("https://aone-stage.aj-ex.com/");
    const rtoOption=page.getByRole("button",{name:"RTO"});
    rtoOption.click();
    await page.pause();


});