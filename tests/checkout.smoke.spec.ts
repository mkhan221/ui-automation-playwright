import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/users';

const ITEM_NAME = 'Sauce Labs Backpack';

test.describe('Checkout Smoke Tests', () => {
  test('@smoke User can complete checkout successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    await inventoryPage.addItemToCart(ITEM_NAME);
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();

    await checkoutPage.enterCheckoutInfo('John', 'Doe', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();

    expect(await checkoutPage.isCheckoutComplete()).toBeTruthy();
  });
});
