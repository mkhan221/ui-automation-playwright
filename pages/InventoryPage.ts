import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async isLoaded(): Promise<boolean> {
    return await this.page.locator('.inventory_list').isVisible();
  }

  async addItemToCart(itemName: string) {
    await this.page
      .locator('.inventory_item')
      .filter({ hasText: itemName })
      .locator('button')
      .click();
  }

  async removeItemFromCart(itemName: string) {
    await this.page
      .locator('.inventory_item')
      .filter({ hasText: itemName })
      .locator('button')
      .click();
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getCartItemCount(): Promise<number> {
    const badge = this.page.locator('.shopping_cart_badge');
    if (await badge.isVisible()) {
      return Number(await badge.textContent());
    }
    return 0;
  }

  async getItemPrice(itemName: string): Promise<string | null> {
  return await this.page
    .locator('.inventory_item')
    .filter({ hasText: itemName })
    .locator('.inventory_item_price')
    .textContent();
}

  async logout() {
    await this.page.click('#react-burger-menu-btn');
    await this.page.click('#logout_sidebar_link');
  }
}
