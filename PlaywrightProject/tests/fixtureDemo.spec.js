const {test,expect,request}=require('@playwright/test'); //these are fixtures = test, expect,request
const {customtest}=require('../utils/fixtures.js')

customtest("Fixtures demo",async({authenticatedPage})=>{
    authenticatedPage.goto("https://rahulshettyacademy.com/client");
})