# SauceDemo QA Engineer Homework

A Playwright + TypeScript solution for the QA Engineer homework assignment.

## Scope

- Manual test design: one positive, two negative, and one edge-case Gherkin scenario.
- Exploratory testing: a reproducible defect-report template. **Replace the clearly marked evidence fields with a defect you personally reproduce before submitting. Do not claim the sample is an observed bug.**
- UI automation: login, identify highest/lowest-priced products, add both, remove the highest-priced item, verify the cart, sort A–Z, add the last product, complete checkout, verify confirmation and empty cart, then log out.

## Prerequisites

- Node.js 20+ (Node 22 LTS recommended)
- npm

## Setup

```bash
npm install
npx playwright install
```

## Run

```bash
# Run the test in Chromium
npm test

# Run with browser visible
npm run test:headed

# Open the HTML report after a run
npm run report
```

## Project structure

```text
.
├── ManualTestCases.feature
├── BugReport.md
├── README.md
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── tests
    ├── fixtures
    │   └── test-fixtures.ts
    ├── pages
    │   ├── LoginPage.ts
    │   ├── InventoryPage.ts
    │   ├── CartPage.ts
    │   └── CheckoutPage.ts
    └── purchase-flow.spec.ts
```

## Test-data strategy

The test does not hardcode the standard credentials. It reads the visible credential hints from the SauceDemo login page:

- username from `.login_credentials`
- password from `.login_password`

It selects the `standard_user` entry and extracts the displayed password. If the page structure or hints change, the test fails with a useful error rather than silently using stale credentials.

## Automation design

- Page Object Model separates page interactions from test intent.
- A custom Playwright fixture provides page objects.
- Product prices are parsed as numbers, not compared as strings.
- Product selection is data-driven from the inventory currently rendered by the application.
- Assertions verify the cart after removal, order confirmation, empty cart, and logout.
- Playwright's auto-waiting locators are used; fixed sleeps are avoided.

## Important submission note

`BugReport.md` is a structured report template. The homework explicitly requires a bug personally identified and reproduced. Perform exploratory testing in the live application, replace the marked fields with your actual observations, and attach genuine screenshots/video or trace evidence before submitting. Do not submit an invented defect as if it were reproduced.

## GitHub submission

After reviewing and running the project:

```bash
git init
git add .
git commit -m "Add SauceDemo QA homework solution"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repository>.git
git push -u origin main
```

Submit the resulting repository URL to the interviewer.
