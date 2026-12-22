import { test, expect } from './fixtures/test-fixtures';

test('purchase highest and lowest priced products, remove highest, add last A-Z product, checkout and logout',
  async ({ page, loginPage, inventoryPage, cartPage, checkoutPage }) => {
    // 1–2. Open login page and obtain the currently displayed standard-user credentials.
    await loginPage.open();
    await loginPage.loginAsStandardUser();

    // 3. Identify the highest- and lowest-priced products from the live inventory.
    await inventoryPage.expectLoaded();
    const products = await inventoryPage.getProductsWithPrices();
    const highestPriced = [...products].sort((a, b) => b.price - a.price)[0];
    const lowestPriced = [...products].sort((a, b) => a.price - b.price)[0];

    expect(highestPriced.name).not.toBe(lowestPriced.name);

    // 4. Add both products and verify the initial cart.
    await inventoryPage.addProductToCart(highestPriced.name);
    await inventoryPage.addProductToCart(lowestPriced.name);
    await inventoryPage.openCart();
    await cartPage.expectProductNames([highestPriced.name, lowestPriced.name]);

    // 5. Remove the highest-priced product and verify that only the lowest remains.
    await cartPage.removeProduct(highestPriced.name);
    await cartPage.expectProductNames([lowestPriced.name]);

    // 6. Return to inventory, sort A–Z, and add the last product in the sorted list.
    await page.locator('[data-test="continue-shopping"]').click();
    await inventoryPage.sortByNameAscending();
    const sortedNames = await inventoryPage.getProductNamesInDisplayedOrder();
    expect(sortedNames.length).toBeGreaterThan(0);
    expect(sortedNames).toEqual([...sortedNames].sort((a, b) => a.localeCompare(b)));

    const lastProductName = sortedNames[sortedNames.length - 1];
    await inventoryPage.addProductToCart(lastProductName);

    // 7. Verify cart content and proceed to checkout.
    await inventoryPage.openCart();
    await cartPage.expectProductNames([lowestPriced.name, lastProductName]);
    await cartPage.proceedToCheckout();

    // 8. Complete checkout.
    await checkoutPage.fillInformation('Bala', 'Shanmugam', '600001');
    await checkoutPage.continue();
    await checkoutPage.expectOverview();
    await cartPage.expectProductNames([lowestPriced.name, lastProductName]);
    await checkoutPage.finishOrder();

    // 9. Verify order completion and that the cart is empty.
    await checkoutPage.expectOrderConfirmation();
    await checkoutPage.backToProducts();
    await inventoryPage.openCart();
    await cartPage.expectEmpty();

    // 10. Log out and verify the login page is displayed again.
    await inventoryPage.logout();
    await expect(page.locator('#login-button')).toBeVisible();
  });
