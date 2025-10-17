# Quick Start Guide

This guide will help you customize this Playwright boilerplate for your specific application.

## Step 1: Install Dependencies

```bash
npm install
npm run install-browsers
```

## Step 2: Configure Your Application URLs

Open `playwright.config.ts` and update the `getBaseUrl` function with your actual URLs:

```typescript
const getBaseUrl = (env: string) => {
  switch (env) {
    case 'local':
      return 'http://localhost:3000'        // Your local dev server
    case 'dev':
      return 'https://your-app.dev'         // Your .dev environment
    case 'staging':
      return 'https://your-app.staging'     // Your staging environment
    case 'production':
      return 'https://your-app.com'         // Your production URL
    default:
      return 'http://localhost:3000'
  }
}
```

## Step 3: Configure Base Path (if needed)

If your application is nested under a specific path in certain environments (e.g., `/app` or `/network/myapp`), update the `getBasePath` function:

```typescript
const getBasePath = (env: string) => {
  return env === 'dev' || env === 'production' 
    ? '/app'  // Add your path prefix here
    : ''      // Local usually has no prefix
}
```

## Step 4: Update Web Server Command

If you're not using the default `npm run dev`, update the web server command in `playwright.config.ts`:

```typescript
const webServer = ENV === 'local'
  ? {
      command: 'npm run dev',  // or 'yarn dev', 'pnpm dev', etc.
      url: 'http://localhost:3000',
      // ... rest of config
    }
  : undefined
```

## Step 5: Create Your First Page Object

Let's create a page object for a page in your app:

1. **Create a feature directory and page object file:**
   
   ```bash
   mkdir tests/page-objects/your-feature
   ```
   
   `tests/page-objects/your-feature/yourFeaturePage.ts`
   
   ```typescript
   import { BasePage } from '../base/basePage'
   
   export class YourFeaturePage extends BasePage {
     // Define your locators
     private get yourButton() {
       return this.page.getByRole('button', { name: /your button text/i })
     }
     
     private get yourInput() {
       return this.page.getByLabel(/your input label/i)
     }
     
     // Define your methods
     async clickYourButton() {
       await this.yourButton.click()
       await this.waitForPageToLoad()
     }
     
     async fillYourInput(value: string) {
       await this.fillInput(this.yourInput, value)
     }
   }
   ```

2. **Add factory method in `pageFactory.ts`:**
   
   ```typescript
   import { YourFeaturePage } from './your-feature/yourFeaturePage'
   
   // Add inside the PageFactory class:
   async yourFeaturePage(): Promise<YourFeaturePage> {
     await this.navigateTo('/your-page-path')
     return new YourFeaturePage(this.page)
   }
   ```

3. **Use in a test:**
   
   ```typescript
   import { test, expect } from '@playwright/test'
   import { pageFactory } from '../page-objects/pageFactory'
   
   test('your test', async ({ page }) => {
     const yourFeaturePage = await pageFactory(page).yourFeaturePage()
     
     await yourFeaturePage.fillYourInput('test value')
     await yourFeaturePage.clickYourButton()
     
     // Add assertions
   })
   ```

## Step 6: Add Your Test Data

Update `tests/test-data/testData.ts` with data specific to your application:

```typescript
export interface YourDataType {
  field1: string
  field2: number
}

export const yourTestData: YourDataType = {
  field1: 'test value',
  field2: 123,
}
```

## Step 7: Write Your First Real Test

Replace the example tests with tests for your application:

`tests/e2e/your-feature.spec.ts`

```typescript
import { test, expect } from '@playwright/test'
import { pageFactory } from '../page-objects/pageFactory'
import { yourTestData } from '../test-data/testData'

test.describe('Your Feature', () => {
  test('should do something', async ({ page }) => {
    const yourFeaturePage = await pageFactory(page).yourFeaturePage()
    
    // Your test steps
    await yourFeaturePage.fillYourInput(yourTestData.field1)
    
    // Your assertions
    expect(true).toBe(true)
  })
})
```

## Step 8: Run Your Tests

```bash
# Run all tests
npm test

# Run in headed mode to see what's happening
npm run test:headed

# Run in UI mode for debugging
npm run test:ui
```

## Tips for Success

### Finding Selectors

Use Playwright's codegen to help identify selectors:

```bash
npm run codegen http://localhost:3000
```

This opens a browser and inspector that shows you the best selectors for elements.

### Organizing Tests

- **E2E tests** (`tests/e2e/`) - Full user journeys, feature tests
- **Smoke tests** (`tests/smoke/`) - Critical path, fast checks
- Group related tests in the same file
- Use descriptive test names that explain what is being tested

### Selector Best Practices

Prefer accessibility-friendly selectors:

```typescript
// ✅ Good - Accessible
this.page.getByRole('button', { name: 'Submit' })
this.page.getByLabel('Email')
this.page.getByTestId('user-profile')

// ❌ Avoid - Brittle
this.page.locator('.btn-primary')
this.page.locator('div > div > button:nth-child(3)')
```

### Handling Authentication

If your app requires login, consider:

1. **Create a login fixture:**
   
   ```typescript
   // tests/fixtures/auth.ts
   import { test as base } from '@playwright/test'
   
   export const test = base.extend({
     authenticatedPage: async ({ page }, use) => {
       // Login logic here
       await use(page)
     },
   })
   ```

2. **Use it in tests:**
   
   ```typescript
   import { test } from '../fixtures/auth'
   
   test('authenticated test', async ({ authenticatedPage }) => {
     // Test with authenticated page
   })
   ```

### Debugging Failed Tests

```bash
# Run with debug flag
npm run test:debug

# Or use trace viewer for failed tests
npx playwright show-trace test-results/path-to-trace.zip
```

## Next Steps

1. Remove the example page object directories (home/, login/) that you don't need
2. Create feature-specific directories and page objects for your actual application
3. Write smoke tests for critical user flows
4. Write comprehensive E2E tests for features
5. Set up CI/CD to run tests automatically

## Real-World Structure Example

As your app grows, your page-objects structure might look like:

```
page-objects/
├── base/
│   └── basePage.ts
├── authentication/
│   ├── loginPage.ts
│   ├── signupPage.ts
│   └── forgotPasswordPage.ts
├── dashboard/
│   ├── dashboardPage.ts
│   └── widgetsComponent.ts
├── checkout/
│   ├── cartPage.ts
│   ├── checkoutPage.ts
│   └── confirmationPage.ts
└── pageFactory.ts
```

This domain-driven structure makes it easy to find and maintain page objects.

## Common Customizations

### Adding API Testing

```typescript
// In a test
const response = await page.request.get('/api/endpoint')
expect(response.ok()).toBeTruthy()
```

### Adding Visual Regression Testing

```typescript
await expect(page).toHaveScreenshot('page-name.png')
```

### Adding Multiple Projects/Browsers

In `playwright.config.ts`, uncomment the additional browser projects:

```typescript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
],
```

## Need Help?

- Check the [main README](./README.md) for detailed documentation
- Review [Playwright documentation](https://playwright.dev)
- Look at the example tests for patterns and best practices

Happy Testing! 🎭

