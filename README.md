# AutomationExercise – Playwright Automation Testing

## Project Overview

This is a self-learning automation testing project built using **Playwright with TypeScript**. The project focuses on automating UI and API test scenarios for the [Automation Exercise](https://automationexercise.com/) website.

The main objective of this project is to gain practical experience in automation testing, framework design, reusable test components, API testing, and CI/CD integration using GitHub Actions.

## Tech Stack

- **Programming Language:** TypeScript
- **Automation Framework:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **API Testing:** Playwright APIRequestContext
- **CI/CD:** GitHub Actions
- **Version Control:** Git and GitHub
- **Browser:** Chromium

## Project Features

### 1. UI Automation Testing

Automated UI test scenarios covering different functionalities of the website, including:

- User registration and login
- Logout functionality
- Product browsing and product details
- Product search
- Category and brand navigation
- Adding and removing products from the cart
- Cart quantity verification
- Checkout and order placement
- Address verification during checkout
- Contact Us form submission
- Product reviews
- Subscription functionality
- Invoice download
- Page scrolling and navigation

### 2. API Automation Testing

Automated API scenarios covering:

- Get all products list
- Get all brands list
- Search products
- User registration
- User login and logout verification
- User account deletion
- User account details retrieval
- User account updates
- API response status code and response validation

### 3. Framework Design

The project follows a structured automation framework with reusable components:

- **Page Object Model (POM):** Separates page locators and page-related actions from test cases.
- **Fixtures:** Provides reusable setup and test dependencies.
- **Reusable Flows:** Groups related actions into reusable workflows, such as user registration.
- **Utility Classes:** Contains reusable helpers for common operations.
- **Constants:** Maintains reusable test data, URLs, API messages, and status codes.
- **Ad Handler:** Handles advertisement overlays that may interfere with UI interactions.

## Project Structure

```text
AutomationExercise/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── base/
│   └── BasePage.ts
│
├── components/
│   ├── AccountCreatedPage.ts
│   ├── BrandPage.ts
│   ├── CartPage.ts
│   ├── CategoryPage.ts
│   ├── CheckoutPage.ts
│   ├── ContactUsPage.ts
│   ├── DeleteAccountPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── PaymentDonePage.ts
│   ├── PaymentPage.ts
│   ├── ProductDetailsPage.ts
│   ├── ProductsPage.ts
│   ├── SearchResultPage.ts
│   └── SignupPage.ts
│
├── constants/
│   ├── api/
│   │   ├── ApiMessages.ts
│   │   ├── ApiStatusCodes.ts
│   │   └── ApiUrls.ts
│   ├── FilePaths.ts
│   ├── PageTitles.ts
│   ├── TestData.ts
│   └── Urls.ts
│
├── fixtures/
│   ├── ApiFixtures.ts
│   └── Fixtures.ts
│
├── flows/
│   └── UserRegistration.ts
│
├── tests/
│   ├── api/
│   │   ├── BrandsList.spec.ts
│   │   ├── DeleteUserAccount.spec.ts
│   │   ├── GetUserDetail.spec.ts
│   │   ├── Login.spec.ts
│   │   ├── ProductsList.spec.ts
│   │   ├── RegisterUser.spec.ts
│   │   ├── SearchProduct.spec.ts
│   │   └── UpdatedUserAccount.spec.ts
│   │
│   └── ui/
│       ├── BrandPage.spec.ts
│       ├── CartPage.spec.ts
│       ├── CategoryProducts.spec.ts
│       ├── checkoutAddress.spec.ts
│       ├── ContactUsForm.spec.ts
│       ├── DownloadInvoice.spec.ts
│       ├── HomePage.spec.ts
│       ├── LoginUser.spec.ts
│       ├── PlaceOrder.spec.ts
│       ├── ProductReview.spec.ts
│       ├── ProductsPage.spec.ts
│       ├── RecommendedItems.spec.ts
│       ├── RegisterUser.spec.ts
│       ├── scrollTest.spec.ts
│       ├── SearchAndCart.spec.ts
│       └── TestCasesPage.spec.ts
│
├── utils/
│   ├── AdHandler.ts
│   └── RegisteredUser.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ritiksahoo07/AutomationExercise-Playwright.git
```

### 2. Navigate to the project directory

```bash
cd AutomationExercise-Playwright
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright Chromium

```bash
npx playwright install chromium
```

## Running Tests

### Run all tests

```bash
npx playwright test
```

### Run UI tests

```bash
npx playwright test tests/ui
```

### Run API tests

```bash
npx playwright test tests/api
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run a specific test file

```bash
npx playwright test tests/ui/HomePage.spec.ts
```

### Run tests using grep

```bash
npx playwright test --grep "Test Case 1"
```

### View the HTML report

```bash
npx playwright show-report
```

## CI/CD Integration – GitHub Actions

The project is integrated with **GitHub Actions** to execute automated tests through a CI workflow.

The workflow is configured to run on:

- Push events to the `main` branch
- Pull requests targeting the `main` branch

### CI Workflow

The workflow performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 20.
3. Installs project dependencies using `npm ci`.
4. Installs Playwright Chromium and its dependencies.
5. Executes the automated test suite.
6. Uploads Playwright HTML reports and test results as GitHub Actions artifacts.

### Playwright CI Configuration

- Browser: Chromium
- Workers: 1 in CI
- Retries: 2 in CI
- Reporter: HTML
- Trace: Captured on the first retry

Test reports and execution artifacts can be downloaded from the respective GitHub Actions workflow runs.

## CI Execution Results

In one recorded GitHub Actions execution, the project produced the following results:

| Result | Tests |
|---|---:|
| Passed | 30 |
| Failed | 5 |
| Flaky | 5 |
| **Total** | **40** |

**Note:** These results represent one CI execution. Some tests are still affected by intermittent failures, retries, and the availability or loading behavior of the demo website. Further improvements to test stability and reliability are ongoing.

## Future Improvements

- Improve test stability and reliability.
- Reduce flaky tests and investigate remaining failures.
- Strengthen test data management and test isolation.
- Expand API test coverage.
- Improve CI execution and reporting.

## Repository

GitHub: https://github.com/ritiksahoo07/AutomationExercise-Playwright

---

**Disclaimer:** This is an independent learning project developed for practical experience with Playwright automation testing and CI/CD. The application under test is the publicly available Automation Exercise demo website.
