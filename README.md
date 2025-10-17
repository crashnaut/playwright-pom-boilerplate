# Playwright POM Boilerplate

Production-ready Playwright testing framework with Page Object Model, Docker support, and CI/CD workflows.

## Features

- ✅ **Domain-Driven POM** - Feature-specific directories, not generic "pages"
- ✅ **Combined Factory + Navigation** - Single file, simplified pattern
- ✅ **Multi-Environment** - Local, dev, staging, production
- ✅ **Docker Support** - Consistent testing across environments
- ✅ **CI/CD Ready** - GitHub Actions workflows included
- ✅ **TypeScript** - Full type safety

## You'll need

1. **Node.js 20+** (LTS) - `node --version` or install latest: https://nodejs.org/
2. **pnpm** - `curl -fsSL https://get.pnpm.io/install.sh | sh -` (https://pnpm.io/installation)
   - Or via npm: `npm install -g pnpm`
3. **Docker** (for Docker-based testing) - Recommend [OrbStack](https://orbstack.dev/) (fast, lightweight)
   - Or [Docker Desktop](https://www.docker.com/products/docker-desktop/) / [Rancher Desktop](https://rancherdesktop.io/)

(and want)
1. **Playwright VS Code extension** - https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright

## Quick Start

```bash
# Install dependencies
pnpm install && pnpm run install-browsers

# Update playwright.config.ts with your URLs
# Update webServer command if not using 'pnpm run dev'

# Run tests
pnpm test                    # All tests
pnpm run test:headed         # See browser
pnpm run test:ui            # Debug mode

# Docker
pnpm run docker:build
pnpm run docker:test:local   # Test local code changes
pnpm run docker:test:dev     # Test deployed environment
```

## Project Structure

```
playwright-pom-boilerplate/
├── .github/workflows/          # CI/CD workflows
├── tests/
│   ├── e2e/                    # E2E tests
│   ├── smoke/                  # Smoke tests
│   ├── page-objects/
│   │   ├── base/               # Base classes
│   │   ├── home/               # Feature domains (not "pages/")
│   │   ├── login/
│   │   └── pageFactory.ts      # Combined factory + navigation
│   ├── test-data/              # Centralized test data
│   └── utils/                  # Helpers
├── Dockerfile.playwright       # Docker setup
├── playwright.config.ts        # Multi-environment config
└── package.json
```

## Usage

### Writing Tests

```typescript
import { test, expect } from '@playwright/test'
import { pageFactory } from '../page-objects/pageFactory'

test('example', async ({ page }) => {
  // Navigate + get page object in one line
  const loginPage = await pageFactory(page).loginPage()
  await loginPage.login('user@example.com', 'password')
})
```

### Adding Page Objects

```bash
mkdir tests/page-objects/dashboard
```

```typescript
// tests/page-objects/dashboard/dashboardPage.ts
import { BasePage } from '../base/basePage'

export class DashboardPage extends BasePage {
  private get element() { return this.page.getByTestId('element') }
  async getContent() { return await this.element.textContent() }
}

// Add to pageFactory.ts
async dashboardPage(): Promise<DashboardPage> {
  await this.navigateTo('/dashboard')
  return new DashboardPage(this.page)
}
```

## Environments

Set `ENVIRONMENT` variable to control test target:

```bash
pnpm run test:local      # http://localhost:3000 (dev server starts)
pnpm run test:dev        # https://your-app.dev
pnpm run test:staging    # https://your-app.staging
```

## Docker Testing

Two modes for different use cases:

| Mode | Use Case | Command |
|------|----------|---------|
| **Local** | PR testing, code changes | `docker:test:local` |
| **Remote** | Deployed environments | `docker:test:dev` |

**Local Mode** - Dev server runs in container, tests against localhost  
**Remote Mode** - Tests against external deployed URL

## CI/CD Workflows

Three GitHub Actions workflows included:

- **`playwright-pr.yml`** - Tests on PRs (local mode)
- **`playwright-dev.yml`** - Tests deployed environments (remote mode)
- **`playwright-smoke.yml`** - Periodic smoke tests

All workflows use Docker for consistency.

## Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Step-by-step customization guide
- **[STRUCTURE.md](./STRUCTURE.md)** - Architecture and design decisions
- **[DOCKER.md](./DOCKER.md)** - Docker testing deep dive, troubleshooting
- **[SUMMARY.md](./SUMMARY.md)** - Complete feature overview

## Key Concepts

### Domain-Driven Structure
Feature-specific directories scale better:
```
page-objects/
├── base/
├── authentication/    # Not "pages/"
│   ├── loginPage.ts
│   └── signupPage.ts
├── checkout/
└── dashboard/
```

### Combined Factory
Navigation + factory in one file for simplicity:
```typescript
const page = await pageFactory(page).yourPage()  // navigates automatically
```

### Environment-Based Config
`ENVIRONMENT=local` → starts dev server via `webServer` config  
`ENVIRONMENT=dev` → uses external baseURL, no server startup

## Scripts

```bash
# Testing
pnpm test                    # All tests
pnpm run test:e2e           # E2E only
pnpm run test:smoke         # Smoke only
pnpm run test:local         # Local environment
pnpm run test:dev           # Dev environment

# Docker
pnpm run docker:build       # Build image
pnpm run docker:test:local  # Test with local server
pnpm run docker:test:dev    # Test deployed environment

# Utilities
pnpm run test:ui            # Interactive debug mode
pnpm run report             # View HTML report
pnpm run codegen            # Generate tests
```

## Configuration

Update `playwright.config.ts`:

```typescript
// Set your URLs
const getBaseUrl = (env: string) => {
  switch (env) {
    case 'local': return 'http://localhost:3000'
    case 'dev': return 'https://your-app.dev'      // Update
    case 'staging': return 'https://your-app.staging'  // Update
    case 'production': return 'https://your-app.com'    // Update
  }
}

// Set dev server command
webServer: {
  command: 'pnpm run dev',  // Or your command
  url: 'http://localhost:3000',
}
```

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Docker Guide](./DOCKER.md)
- [Architecture Details](./STRUCTURE.md)

## License

MIT
