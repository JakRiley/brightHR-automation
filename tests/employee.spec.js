import { test, expect } from '@playwright/test';

const baseUrl = 'https://sandbox-login.brighthr.com/login';
const email = 'jakriley@live.co.uk';
const password = 'JakRiley123!';

test.describe('BrightHR Employee Management', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(baseUrl);

    // Log in using accessible labels
    await page.getByLabel('Email').fill(email);
     await page.getByLabel('Password').fill(password);
       await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForURL('**/dashboard');
  });

  test('Add first employee', async ({ page }) => {
    await page.getByRole('link', { name: 'Employees' }).click();
      await page.getByRole('button', { name: 'Add employee' }).click();

    // Fill employee details using labels
    await page.getByLabel('First name').fill('John');
      await page.getByLabel('Last name').fill('Smith');
        await page.getByLabel('Email address').fill('John.Smith@test.com');
          await page.getByLabel('Phone number').fill('0123456789');

    // Set a start date
    // await page.getByLabel('Start date').click();
    // await page.getByRole('button', { name: /\b\d{1,2}\b/ }).nth(0).click();

    // Save employee
    await page.getByRole('button', { name: 'Save new employee' }).click();

    // Verify new profile is visible
    await expect(page.getByText('John Smith')).toBeVisible();
  });

  test('Add second employee', async ({ page }) => {
    await page.getByRole('link', { name: 'Employees' }).click();
      await page.getByRole('button', { name: 'Add employee' }).click();

    await page.getByLabel('First name').fill('George');
      await page.getByLabel('Last name').fill('Riley');
        await page.getByLabel('Email address').fill('George.Riley@test.com');
          await page.getByLabel('Phone number').fill('0987654321');

    // await page.getByLabel('Start date').click();
    // await page.getByRole('button', { name: /\b\d{1,2}\b/ }).nth(0).click();

    await page.getByRole('button', { name: 'Save new employee' }).click();

    await expect(page.getByText('George Riley')).toBeVisible();
  });

test('Verify both employees appear', async ({ page }) => {
  await page.getByRole('link', { name: 'Employees' }).click();

  await expect(page.getByRole('heading', { name: 'John Smith' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'George Riley' })).toBeVisible();
});

});