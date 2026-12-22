import {test,expect} from '@playwright/test';


test("Web Form Test", async ({page }) => {
    await page.goto("https://www.qapractice.com/practice-forms")
    await page.getByRole('combobox', { name: 'Country of Residence' }).selectOption('India');
    await page.getByRole('combobox', { name: 'Title' }).selectOption('Mrs.');

   
    await page.getByRole('textbox', { name: 'First Name' }).fill("John");
    await page.getByRole('textbox', { name: 'Last Name' }).fill("Doe");
    await page.getByRole('textbox', { name: 'Date of Birth' }).click();
    // await page.getByRole('gridcell', { name: 'Choose Sunday, September 10th, 1989' }).click();
    while('August 2005' !== await page.locator('.react-datepicker__current-month').textContent()){
        await page.getByRole('button', { name: 'Previous Month' }).click();
    }
    // await page.getByRole('button', { name: 'Previous Month' }).click();
    await page.locator('[class="react-datepicker__week"]>div[aria-label*="August 26th, 2005"]').click();
    //await page.pause();
    await page.getByRole('textbox', { name: 'Date of Joining (dd/mm/yyyy)' }).fill("12/12/2020");
    await page.getByRole('textbox', { name: 'Email Address' }).fill("JohnDoe@gmail.com");
    await page.getByRole('textbox', { name: 'Phone Number' }).fill("1234567890");
    await page.getByRole('radio', { name: 'Email' }).click();
    
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(2000);
    expect(await page.getByTestId('forms-success').isVisible()).toBeTruthy();
    await page.getByRole('button', { name: 'Go Back to Form' }).click();


});