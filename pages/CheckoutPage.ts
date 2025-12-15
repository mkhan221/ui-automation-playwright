import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async enterCheckoutInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', postalCode);
  }

  async continue() {
    await this.page.click('#continue');
  }

  async finish() {
    await this.page.click('#finish');
  }

  async getErrorMessage(): Promise<string | null> {
    const error = this.page.locator('[data-test="error"]');
    if (await error.isVisible()) {
      return await error.textContent();
    }
    return null;
  }

  async isCheckoutComplete(): Promise<boolean> {
    return await this.page.locator('.complete-header').isVisible();
  }
}
