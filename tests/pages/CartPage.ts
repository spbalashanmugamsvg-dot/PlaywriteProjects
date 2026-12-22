import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectProductNames(expectedNames: string[]): Promise<void> {
    const actualNames = (await this.page.locator('.cart_item .inventory_item_name').allInnerTexts())
      .map((name) => name.trim())
      .sort();
    expect(actualNames).toEqual([...expectedNames].sort());
  }

  async removeProduct(productName: string): Promise<void> {
    const item = this.page.locator('.cart_item').filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
    await item.getByRole('button', { name: /^Remove$/i }).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.locator('[data-test="checkout"]').click();
  }

  async expectEmpty(): Promise<void> {
    await expect(this.page.locator('.cart_item')).toHaveCount(0);
    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  }
}
