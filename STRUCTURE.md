# Project Structure

This document explains the purpose of each file and directory in the boilerplate.

## 📁 Complete File Tree

```
playwright-pom-boilerplate/
│
├── 📁 tests/                           # All test-related code
│   │
│   ├── 📁 e2e/                         # End-to-end test specifications
│   │   ├── home.spec.ts                # Example: Home page tests
│   │   └── login.spec.ts               # Example: Login flow tests
│   │
│   ├── 📁 smoke/                       # Smoke test specifications
│   │   └── smoke.spec.ts               # Quick critical path checks
│   │
│   ├── 📁 page-objects/                # Page Object Model implementation
│   │   │
│   │   ├── 📁 base/                    # Base page classes
│   │   │   └── basePage.ts             # Base class with common methods
│   │   │
│   │   ├── 📁 home/                    # Home page domain
│   │   │   └── homePage.ts             # Home page object
│   │   │
│   │   ├── 📁 login/                   # Login/auth domain
│   │   │   └── loginPage.ts            # Login page object
│   │   │
│   │   └── pageFactory.ts              # Factory + Navigation (combined)
│   │
│   ├── 📁 test-data/                   # Centralized test data
│   │   └── testData.ts                 # Test data with type definitions
│   │
│   └── 📁 utils/                       # Helper utilities
│       ├── helpers.ts                  # Common test helper functions
│       └── dateHelpers.ts              # Date/time utility functions
│
├── 📄 playwright.config.ts             # Playwright configuration
├── 📄 tsconfig.json                    # TypeScript configuration
├── 📄 package.json                     # Dependencies and scripts
├── 📄 .gitignore                       # Git ignore rules
│
├── 📄 README.md                        # Main documentation
├── 📄 QUICKSTART.md                    # Step-by-step setup guide
└── 📄 STRUCTURE.md                     # This file - structure explanation
```

## 📋 File Purposes

### Root Level

| File | Purpose |
|------|---------|
| `playwright.config.ts` | Main Playwright configuration - environments, browsers, reporters, timeouts |
| `tsconfig.json` | TypeScript compiler settings and path aliases |
| `package.json` | Dependencies, scripts, and project metadata |
| `.gitignore` | Files to exclude from version control |

### tests/page-objects/

**Domain-Driven Organization with Combined Factory & Navigation**

This boilerplate uses feature/domain-specific directories instead of a generic "pages" folder. This makes the codebase more maintainable and easier to navigate as it grows.

| Directory/File | Purpose |
|----------------|---------|
| `pageFactory.ts` | **Combined:** Factory methods + Navigation logic. Single source for creating page objects with automatic navigation |
| `base/` | Contains base classes used across all page objects |
| `base/basePage.ts` | Base class with common methods (getButton, getInput, wait helpers, etc.) |
| `home/` | Home page domain - contains all home-related page objects |
| `home/homePage.ts` | Example page object for home/landing page |
| `login/` | Login/authentication domain - contains all auth-related page objects |
| `login/loginPage.ts` | Example page object for login page |

**Why Domain-Driven Directories?**

Instead of a generic `pages/` folder, we use feature-specific directories:
- **Clearer organization** - `login/loginPage.ts` is more descriptive than `pages/loginPage.ts`
- **Scalability** - Each domain can have multiple related files (page objects, components, helpers)
- **Better maintenance** - Related code stays together
- **Real-world structure** - Matches how teams think about features

**Example Growth:**

```
page-objects/
├── base/
│   └── basePage.ts
├── authentication/              # Auth domain grows
│   ├── loginPage.ts
│   ├── signupPage.ts
│   ├── forgotPasswordPage.ts
│   └── authHelpers.ts          # Domain-specific helpers
├── checkout/                    # Checkout domain
│   ├── cartPage.ts
│   ├── checkoutPage.ts
│   └── paymentComponent.ts     # Reusable component
└── pageFactory.ts
```

**Why Combined Factory & Navigation?**

For non-monorepo projects:
- Simpler mental model (one file instead of two)
- Automatic navigation when creating page objects
- Less boilerplate code
- Easier to maintain for single applications

**Usage:**

```typescript
// One line: navigate + get page object
const loginPage = await pageFactory(page).loginPage()

// Instead of two steps in separate pattern:
// await navigate(page).loginPage()
// const loginPage = new LoginPage(page)
```

### tests/test-data/

| File | Purpose |
|------|---------|
| `testData.ts` | Centralized test data with TypeScript interfaces. Makes test data reusable and type-safe |

**Benefits:**
- Single source of truth for test data
- Easy to update across all tests
- Type-safe with TypeScript interfaces
- Can generate dynamic data (emails, phone numbers, etc.)

### tests/e2e/

End-to-end test specifications that verify complete user flows and features.

| File | Purpose |
|------|---------|
| `home.spec.ts` | Example: Tests for home page functionality |
| `login.spec.ts` | Example: Tests for login flow |

**Characteristics:**
- Comprehensive feature coverage
- Multiple steps and interactions
- May take longer to run
- Focus on real user journeys

### tests/smoke/

Quick smoke tests to catch critical issues.

| File | Purpose |
|------|---------|
| `smoke.spec.ts` | Fast checks for critical paths (app loads, key pages accessible) |

**Characteristics:**
- Fast execution (< 30 seconds total)
- Critical path only
- Run before deployments
- High-level checks

### tests/utils/

Reusable helper functions to avoid code duplication.

| File | Purpose |
|------|---------|
| `helpers.ts` | Common test helpers (wait functions, navigation, modal handling, etc.) |
| `dateHelpers.ts` | Date/time utilities (formatting, age calculation, date generation) |

**Why separate utils?**
- DRY (Don't Repeat Yourself)
- Easier to maintain
- Can be imported anywhere
- Standardizes common operations

## 🔑 Key Differences from Monorepo Structure

### 1. Domain-Driven Organization

**Monorepo (cnf-apps):**
```
page-objects/
├── credit-cards/
│   ├── creditCardsExplorePage.ts
│   └── creditCardsSearchPage.ts
├── lending/
│   ├── lendingExplorePage.ts
│   └── lendingSearchPage.ts
├── navigationPage.ts      # Separate navigation logic
└── pageFactory.ts         # Separate factory logic
```

**This Boilerplate:**
```
page-objects/
├── base/
│   └── basePage.ts
├── home/                  # Domain name, not "pages"
│   └── homePage.ts
├── login/                 # Feature-specific directory
│   └── loginPage.ts
└── pageFactory.ts         # Combined factory + navigation
```

**Why?** 
- Feature-specific directories are more descriptive than "pages"
- Clearer mental model as codebase grows
- Each domain can contain multiple related files
- Easier to find and maintain related code

### 2. Simplified Config

**Monorepo:** Multiple projects, complex filtering, per-app web servers

**This Boilerplate:** Single project, environment-based URLs, simpler configuration

### 3. Flatter Structure

**Monorepo:** Deep nesting (playwright/page-objects/credit-cards/creditCardsSearchPage.ts)

**This Boilerplate:** Feature-driven organization (tests/page-objects/login/loginPage.ts)

## 📝 Environment Configuration

Environments are handled through:

1. **playwright.config.ts** - Defines base URLs per environment
2. **pageFactory.ts** - Applies environment-specific path prefixes
3. **ENVIRONMENT variable** - Switches between configs

```bash
# Local (default)
npm test

# Development (.dev server)
ENVIRONMENT=dev npm test

# Or use predefined scripts
npm run test:dev
```

## 🎯 Recommended Workflow

### When Adding a New Page

1. Create feature directory in `tests/page-objects/your-feature/`
2. Create page object `tests/page-objects/your-feature/yourFeaturePage.ts`
3. Extend `BasePage` for common methods
4. Add factory method in `pageFactory.ts`
5. Create test spec in `tests/e2e/yourFeature.spec.ts`
6. Add necessary test data in `testData.ts`

### When Adding Test Data

1. Define TypeScript interface in `testData.ts`
2. Create data instances
3. Export for use in tests
4. Import in test specs as needed

### When Adding Utilities

1. Add function to appropriate utils file
2. Export it
3. Import where needed
4. Avoid duplicating logic

## 🔄 Extensibility

### Adding New Utilities

```typescript
// tests/utils/apiHelpers.ts
export async function makeApiCall(endpoint: string) {
  // Implementation
}
```

### Adding Fixtures

```typescript
// tests/fixtures/auth.ts
import { test as base } from '@playwright/test'

export const test = base.extend({
  // Your fixtures
})
```

### Adding Global Setup

```typescript
// tests/utils/globalSetup.ts
export default async function globalSetup() {
  // Setup code
}
```

Then reference in `playwright.config.ts`:
```typescript
globalSetup: './tests/utils/globalSetup.ts'
```

## 📚 Next Steps

1. Review [QUICKSTART.md](./QUICKSTART.md) for setup instructions
2. Read [README.md](./README.md) for comprehensive documentation
3. Explore the example tests to understand patterns
4. Start creating page objects for your application
5. Write tests using the established patterns

---

**Note:** This structure is optimized for single applications. For monorepos or multiple projects, consider the more complex structure used in cnf-apps with separate navigation and factory files.

