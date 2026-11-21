import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto("https://eventhub.rahulshettyacademy.com/");
  await page.getByPlaceholder("you@email.com").fill("m.aamer436b@gmail.com");
  await page.getByPlaceholder("••••••").fill("Rahulshetty@1234");
  await page.locator("text=Sign In").last().click();
  await page.getByRole("button",{name:'Admin'}).click();
  await page.getByRole("link",{name:'Manage Events'}).first().click();
  await page.getByRole("textbox",{name:'Title*'}).fill("Event6");
  await page.getByPlaceholder("Describe the event…").fill("Test Event6");
  await page.getByLabel("category").selectOption("Concert");
  await page.getByLabel("city").fill("Hyderabad");
  await page.getByRole('textbox', { name: 'Venue*' }).fill('test venue 1');
  await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2026-11-27T11:00');
  await page.getByRole('spinbutton', { name: 'Price ($)*' }).click();
  await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('100');
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).click();
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('400');
  await page.getByText("Add Event").click();
  //await page.pause();
  for(let i=0;i<2;++i){
    await page.getByRole("link",{name:'Home'}).click();
    const beforeSeats=await page.locator("article").filter({hasText:"Event6"}).locator("span").nth(3).textContent();
    console.log("Before seats "+beforeSeats);
    await page.locator("article").filter({hasText:"Event6"}).getByRole("link",{name:'Book Now'}).click();
    if(i===1){
        await page.getByRole("button",{name:'+'}).click();
        await page.getByRole("button",{name:'+'}).click();
    }
    await page.getByPlaceholder("Your full name").fill("TEST");
    await page.getByPlaceholder("you@email.com").fill("m.aamer436b@gmail.com");
    await page.getByRole("textbox",{name:'Phone Number*'}).fill("+91 11111 11111");
    await page.getByRole("button",{name:'Confirm Booking'}).click();
    }
  await page.getByRole("link",{name:'Home'}).click();
  await page.locator("article").first().waitFor();
  const afterSeats=await page.locator("article").filter({hasText:"Event6"}).locator("span").nth(3).textContent();
  console.log("after seats "+afterSeats);

  await page.getByRole("link",{name:'My Bookings'}).first().click();
  await page.locator("#booking-card").first().waitFor();
  const bookingCards=page.locator("#booking-card");
  for(let i=0;i<await bookingCards.count();++i){
    if (await bookingCards.nth(i).locator("h3").textContent() === 'Event6'){
        const t=await bookingCards.nth(i).locator("span").nth(4).textContent()
        console.log("t val "+t)
        if(String(t).includes("3 tickets")){
            await bookingCards.nth(i).getByRole("button",{name:'View Details'}).click()
            await page.getByRole("button",{name:'Check eligibility for refund?'}).click();
            await expect(page.getByText("Not eligible for refund. Group bookings (3 tickets) are non-refundable.")).toBeVisible();
        }
        if(String(t).includes("1 ticket")){
            await bookingCards.nth(i).getByRole("button",{name:'View Details'}).click()
            await page.getByRole("button",{name:'Check eligibility for refund?'}).click();
            await expect(page.getByText("Eligible for refund. Single-ticket bookings qualify for a full refund.")).toBeVisible();
        }
        await page.getByRole("link",{name:'My Bookings'}).first().click();
    }
  }

});