# Test Plan – UI Automation (Sauce Demo)

## 1. Introduction

This test plan defines the scope, approach, resources, and schedule for UI automation testing of the **Sauce Demo** web application using **Playwright with TypeScript**. The goal of this project is to validate critical user flows through a reliable, maintainable, and CI-ready automation suite that simulates real-world QA practices.

---

## 2. Objectives

* Validate core application functionality through automated UI tests
* Ensure critical user journeys are protected by smoke tests
* Identify regressions through negative and boundary testing
* Provide actionable test results with artifacts such as reports, screenshots, and traces
* Enable continuous testing through CI execution

---

## 3. Application Under Test (AUT)

* **Application Name:** Sauce Demo
* **URL:** [https://www.saucedemo.com](https://www.saucedemo.com)
* **Application Type:** E-commerce demo application
* **Primary Features Tested:**

  * Authentication
  * Inventory management
  * Cart functionality
  * Checkout workflow

---

## 4. Test Scope

### 4.1 In Scope

The following areas are covered by automated UI tests:

* User authentication (login and logout)
* Inventory page navigation and product visibility
* Add and remove items from cart
* Cart validation and navigation
* Checkout workflow
* Required field validation
* Data consistency between inventory and cart
* Session and navigation stability

---

### 4.2 Out of Scope

The following areas are intentionally excluded:

* Performance or load testing
* Accessibility testing
* Visual/UI styling validation
* Backend or API testing
* Security or penetration testing

These areas may be considered for future enhancements.

---

## 5. Test Types

### 5.1 Smoke Tests

Smoke tests validate the most critical user flows and are intended to run on every pull request and CI execution.

Examples include:

* Valid user login
* Logout
* Inventory page load
* Add item to cart
* Remove item from cart
* Successful checkout
* Basic navigation between pages

Smoke tests are tagged as `@smoke`.

---

### 5.2 Regression Tests

Regression tests validate negative scenarios and boundary conditions to ensure existing functionality is not broken.

Examples include:

* Invalid login credentials
* Empty username or password
* Checkout with missing required fields
* Attempting checkout with an empty cart

Regression tests are tagged as `@regression`.

---

### 5.3 Data Validation Tests

Data validation tests ensure consistency of values displayed across different pages.

Examples include:

* Product name and price consistency between inventory and cart
* Cart item count accuracy

Data validation tests are tagged as `@datavalidation`.

---

## 6. Test Environment

* **Browser:** Chromium
* **Execution Environment:**

  * Local machine
  * GitHub Actions CI
* **Test Framework:** Playwright
* **Language:** TypeScript

---

## 7. Test Data

* Static test credentials provided by Sauce Demo
* Known product names and prices
* No randomized or dynamically generated critical data

Test data is stored and maintained in the `/fixtures` directory.

---

## 8. Entry and Exit Criteria

### 8.1 Entry Criteria

* Application is accessible
* Test credentials are valid
* Test environment is stable

---

### 8.2 Exit Criteria

* All smoke tests pass successfully
* No flaky or unstable tests
* CI pipeline completes successfully
* Test artifacts are generated for failures
* Test summary documentation is completed

---

## 9. Risks and Mitigations

| Risk                  | Mitigation                       |
| --------------------- | -------------------------------- |
| Demo site instability | Use retries in CI                |
| UI selector changes   | Prefer stable selectors          |
| Flaky tests           | Strict wait strategy and retries |
| Test data limitations | Use deterministic data           |

---

## 10. Deliverables

* Automated UI test suite
* HTML test execution reports
* Screenshots, videos, and traces on failure
* Test plan documentation
* Test summary documentation

---

## 11. Approval

This test plan serves as the baseline for UI automation testing and will be updated as the test suite evolves.

---