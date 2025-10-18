# Playwright POM Boilerplate

Production-ready Playwright testing framework with Page Object Model, Docker support, and CI/CD workflows.

## Features

- ✅ Domain-driven POM structure (feature directories, not generic "pages")
- ✅ Combined factory + navigation pattern
- ✅ Multi-environment support (local, dev, staging, production)
- ✅ Docker-based testing with GitHub Actions workflows
- ✅ TypeScript with full type safety

## You'll need

1. **Node.js 20+** (LTS) - https://nodejs.org/
2. **pnpm** - `curl -fsSL https://get.pnpm.io/install.sh | sh -`
3. **Docker** (optional) - [OrbStack](https://orbstack.dev/) recommended

### 🚀 Rapid Setup with Nix Flakes

Get everything in 5 minutes:

```bash
curl --proto '=https' --tlsv1.2 -sSf -L https://install.determinate.systems/nix | sh -s -- install
git clone https://github.com/crashnaut/nix && cd nix/mac
nix run nix-darwin -- switch --flake .#your-hostname
```

Includes: Node.js 20+, pnpm, OrbStack. [Learn more →](https://crashnaut.com/blog/nix-flakes-for-sdet-setup)

## Quick Start

```bash
pnpm install && pnpm run install-browsers

# Update playwright.config.ts with your URLs

pnpm test                    # Run all tests
pnpm run test:headed         # See browser
pnpm run test:ui            # Debug mode

# Docker
pnpm run docker:build
pnpm run docker:test:local   # Test local changes
pnpm run docker:test:dev     # Test deployed app
```

## Project Structure

```
tests/
├── e2e/                    # E2E tests
├── smoke/                  # Smoke tests
├── page-objects/
│   ├── base/               # Base classes
│   ├── home/               # Domain-specific (not "pages/")
│   ├── login/
│   └── pageFactory.ts      # Combined factory + navigation
├── test-data/              # Centralized test data
└── utils/                  # Helpers
```

[Complete structure →](./STRUCTURE.md)

## Usage

```typescript
import { test, expect } from '@playwright/test'
import { pageFactory } from '../page-objects/pageFactory'

test('example', async ({ page }) => {
  const loginPage = await pageFactory(page).loginPage()
  await loginPage.login('user@example.com', 'password')
})
```

[Detailed guide →](./QUICKSTART.md)

## Environments

```bash
pnpm run test:local      # localhost:3000 (starts dev server)
pnpm run test:dev        # External .dev URL
pnpm run test:staging    # Staging environment
```

## Docker Testing

| Mode | Use Case | Command |
|------|----------|---------|
| **Local** | PR testing | `docker:test:local` |
| **Remote** | Deployed envs | `docker:test:dev` |

[Docker guide →](./DOCKER.md)

## CI/CD

Three GitHub Actions workflows included:
- `playwright-pr.yml` - Tests on PRs
- `playwright-dev.yml` - Tests after deployment
- `playwright-smoke.yml` - Periodic monitoring

[CI/CD setup →](./DOCKER.md)

## Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Step-by-step customization
- **[STRUCTURE.md](./STRUCTURE.md)** - Architecture and design decisions
- **[DOCKER.md](./DOCKER.md)** - Docker testing deep dive
- **[SUMMARY.md](./SUMMARY.md)** - Complete feature overview

## Scripts Reference

```bash
# Testing
pnpm test                    # All tests
pnpm run test:e2e           # E2E only
pnpm run test:smoke         # Smoke only

# Docker
pnpm run docker:build       # Build image
pnpm run docker:test:local  # Test with local server
pnpm run docker:test:dev    # Test deployed environment

# Utilities
pnpm run test:ui            # Interactive debug
pnpm run report             # View HTML report
pnpm run codegen            # Generate tests
```

## Resources

- [Playwright Docs](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Nix Flakes Setup](https://github.com/crashnaut/nix)

## License

MIT
