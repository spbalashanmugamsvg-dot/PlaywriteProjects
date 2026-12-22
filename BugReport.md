# Bug Report

## Summary

**Unable to add products to the cart after navigating back to the Inventory page using the Continue Shopping button**

## Environment

- Application: https://www.saucedemo.com/
- Date/time tested: [22/12/2026, 7:30]
- Browser and version: [Chrome and version 159.0.8154.59]
- Operating system: [Windows 11]
- Test account: error_user
- Build/version-*****

## Preconditions

1. User is logged in to SauceDemo using the standard user account.
2. The Inventory page displays the available products.

## Steps to reproduce

1. Open https://www.saucedemo.com/.
2. Log in using the standard user credentials.
3. Select any product and click **Add to cart**.
4. Verify that the selected product is added to the cart.
5. Click the shopping cart icon.
6. Verify that the previously selected product is displayed on the Cart page.
7. Click the **Continue Shopping** button.
8. Verify that the application navigates back to the Inventory page.
9. Select another product and click **Add to cart**.
10. Observe the Add to cart button click action not able to perform.

## Expected result

- The user should be able to add additional products to the cart.
- The Add to cart button should respond normally.
- The cart badge should update accordingly.
- The newly selected product should appear in the cart.

## Actual result

After navigating back to the Inventory page using the Continue Shopping button, I am unable to add products to the cart again.

Clicking the Add to cart button does not add the newly selected product to the cart.

## Reproducibility

- Attempts: 6
- Successful reproductions: 6
- Reproduction rate: 100%

## Severity and priority

- **Severity:** Medium
- **Priority:** P2
- **Rationale:** This issue affects an important part of the shopping journey because users cannot add additional products after returning from the Cart page. It interrupts the normal shopping flow. The impact and availability of a workaround should be confirmed through further testing. Medium severity and P2 priority are proposed classifications and should be confirmed by the development team.

## Evidence

- Screenshot/video: image.png
- Playwright trace or console/network evidence: Not collected


## Notes

The issue was observed in the following navigation flow:

**Inventory -> Add to Cart -> Cart -> Continue Shopping -> Inventory -> Add to Cart**

Further testing is required to determine whether the issue affects all products, specific products, or particular browser/session conditions.

---