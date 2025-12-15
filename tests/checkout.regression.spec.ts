import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/users';

test.describe('Checkout Regression Tests', () => {
  test('@regression User cannot continue checkout with missing required fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();

    await checkoutPage.continue();

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toContain('Error');
  });
});
