const {test,expect}=require('@playwright/test'); //these are fixtures = test, expect,request
const {customtest}=require('../utils/fixtures.js');


customtest("@API place the order",async({page,createOrder})=>{
    page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },createOrder.token)
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByRole("button",{name:"ORDERS"}).click();
    await page.locator("tbody").waitFor();

    await page.locator("tbody tr").filter({hasText:createOrder.orderId}).getByRole("button",{name:'View'}).click();
    
    const orderDetails = await page.locator(".col-text").textContent();
    expect(createOrder.orderId.includes(orderDetails)).toBeTruthy();
})