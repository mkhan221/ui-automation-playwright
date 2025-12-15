import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async getCartItems(): Promise<string[]> {
    return await this.page
      .locator('.cart_item .inventory_item_name')
      .allTextContents();
  }

  async removeItem(itemName: string) {
    await this.page
      .locator('.cart_item')
      .filter({ hasText: itemName })
      .locator('button')
      .click();
  }

  async goToCheckout() {
    await this.page.click('#checkout');
  }

  async goBackToInventory() {
    await this.page.click('#continue-shopping');
  }
}
