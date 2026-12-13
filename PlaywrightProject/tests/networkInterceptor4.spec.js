const {test,expect,request} =require('@playwright/test');
const loginPayload={
  email: "student@example.com",
  password: "secret123"
};
const orderPayload={
  eventId: 284,
  customerName: "Priya Sharma",
  customerEmail: "priya.sharma@email.com",
  customerPhone: "+91-9876543210",
  quantity: 2
};
let token;
let orderId;

test.beforeAll( async()=>{
    const apiContext = await request.newContext();
    const loginResponse=await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
        {
            data: loginPayload
        }
    );
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson=await loginResponse.json();
    token=loginResponseJson.token;
    console.log("token value "+token);

    const orderResponse=await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",
            {
                data:orderPayload,
                headers:{
                    'Authorization':"Bearer "+token,
                    'Content-type':'application/json'
                }
            });
    const orderResponseJson=await orderResponse.json();
    console.log("booking response ",orderResponseJson)
    orderId=orderResponseJson.data.id;
    console.log("orderid "+orderId)

});

test.beforeEach( ()=>{
//
});
test("API test",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("m.aamer436b@gmail.com");
    await page.getByPlaceholder("••••••").fill("Rahulshetty@1234");
    await page.locator("text=Sign In").last().click();
    await page.waitForLoadState('networkidle');
    await page.goto("https://eventhub.rahulshettyacademy.com/bookings/"+orderId);
    await expect(page.getByRole("heading",{name:'Access Denied'})).toBeVisible();
    const errorMessage = await page.locator(".items-center p").first().textContent();
    expect(errorMessage).toContain("You are not authorized to view this booking.");


});