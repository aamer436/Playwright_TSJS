const {test,expect,request}=require('@playwright/test'); //these are fixtures = test, expect,request
const {customtest}=require('../utils/fixtures.js')


customtest("Fixtures demo",async({authenticatedPage,createOrder,testDataForOrder})=>{
    authenticatedPage.goto("https://rahulshettyacademy.com/client");
    authenticatedPage.getByRole("button",{name:"ORDERS"}).click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible(); 
    //incase fixture return multiple values - specific value called by . operator "createOrder.orderId", "createOrder.token"
    console.log("product name "+testDataForOrder.productName);
})