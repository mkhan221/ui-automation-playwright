import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../fixtures/users';

const ITEM_NAME = 'Sauce Labs Backpack';

test.describe('Cart Smoke Tests', () => {
  test('@smoke User can add and remove item from cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    await inventoryPage.addItemToCart(ITEM_NAME);
    expect(await inventoryPage.getCartItemCount()).toBe(1);

    await inventoryPage.goToCart();
    expect(await cartPage.getCartItems()).toContain(ITEM_NAME);

    await cartPage.removeItem(ITEM_NAME);
    expect(await cartPage.getCartItems()).not.toContain(ITEM_NAME);
  });
});
