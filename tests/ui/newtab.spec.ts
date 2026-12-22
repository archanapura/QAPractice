import {test,expect} from '@playwright/test';

test("Learn how to handle multitabs in playwright",async({context,page})=>{
await page.goto("https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-browser-tabwindow");
await page.getByText('New Tab vs New Window').isVisible()
const newPageObj=context.waitForEvent('page');
await page.getByRole('button', { name: 'Open Playwright Docs' }).click();
const newPage=await newPageObj;
await newPage.waitForLoadState('domcontentloaded');
//console.log(await newPage.title());
expect(await newPage.title()).toBe("Fast and reliable end-to-end testing for modern web apps | Playwright");
await newPage.getByRole('link', { name: 'Testing documentation' }).click();
await newPage.getByRole('link', { name: 'How to install Playwright' }).click();
})