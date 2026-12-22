import { expect, Page, Locator } from '@playwright/test';

export type Product = {
  name: string;
  price: number;
};

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Products');
  }

  private productCard(productName: string): Locator {
    return this.page.locator('.inventory_item').filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
  }

  async getProductsWithPrices(): Promise<Product[]> {
    const cards = this.page.locator('.inventory_item');
    const count = await cards.count();
    const products: Product[] = [];

    for (let index = 0; index < count; index += 1) {
      const card = cards.nth(index);
      const name = (await card.locator('.inventory_item_name').innerText()).trim();
      const priceText = (await card.locator('.inventory_item_price').innerText()).trim();
      const price = Number(priceText.replace(/[^0-9.]/g, ''));

      if (!Number.isFinite(price)) {
        throw new Error(`Invalid price '${priceText}' for product '${name}'.`);
      }

      products.push({ name, price });
    }

    if (products.length < 2) {
      throw new Error(`Expected at least two products, but found ${products.length}.`);
    }

    return products;
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: /^Add to cart$/i }).click();
  }

  async removeProductFromInventory(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: /^Remove$/i }).click();
  }

  async sortByNameAscending(): Promise<void> {
    await this.page.locator('[data-test="product-sort-container"]').selectOption('az');
  }

  async getProductNamesInDisplayedOrder(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allInnerTexts();
  }

  async openCart(): Promise<void> {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async openMenu(): Promise<void> {
    await this.page.locator('#react-burger-menu-btn').click();
    await expect(this.page.locator('#logout_sidebar_link')).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.page.locator('#logout_sidebar_link').click();
  }
}
