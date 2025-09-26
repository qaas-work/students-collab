// Use require() to import the test runner and the Page Object
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage'); // Note the path relative to the test file

test('Verify successful login', async ({ page }) => {
  // Initialize the Page Object by passing the Playwright 'page' fixture
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // Test Assertion
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('Verify failed login shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');

  // Test Assertion using a locator from the Page Object
  const errorMessage = await loginPage.getErrorMessage();
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
});