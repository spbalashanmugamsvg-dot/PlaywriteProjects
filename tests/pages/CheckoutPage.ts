import { expect, Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.page.locator('[data-test="continue"]').click();
  }

  async expectOverview(): Promise<void> {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
  }

  async finishOrder(): Promise<void> {
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectOrderConfirmation(): Promise<void> {
    await expect(this.page.locator('[data-test="complete-header"]'))
      .toHaveText('Thank you for your order!');
  }

  async backToProducts(): Promise<void> {
    await this.page.locator('[data-test="back-to-products"]').click();
  }
}
