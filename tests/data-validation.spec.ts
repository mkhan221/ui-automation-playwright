import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../fixtures/users';

const ITEM_NAME = 'Sauce Labs Backpack';

test.describe('Data Validation Tests', () => {
  test('@datavalidation Product price is consistent between inventory and cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    const inventoryPrice = await inventoryPage.getItemPrice(ITEM_NAME);

    await inventoryPage.addItemToCart(ITEM_NAME);
    await inventoryPage.goToCart();

    const cartItems = await cartPage.getCartItems();
    expect(cartItems).toContain(ITEM_NAME);

    const cartPrice = await page
      .locator('.cart_item')
      .filter({ hasText: ITEM_NAME })
      .locator('.inventory_item_price')
      .textContent();

    expect(cartPrice).toBe(inventoryPrice);
  });
});
