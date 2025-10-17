# Docker-Based Playwright Testing

This guide explains how to run Playwright tests in Docker, both locally and in CI/CD pipelines.

## Overview

Running Playwright tests in Docker provides:
- **Consistency** - Same environment across dev, CI, and different machines
- **Isolation** - Tests run in clean environments
- **No browser installation** - Browsers come pre-installed in the Playwright Docker image
- **CI-ready** - Easy to integrate into GitHub Actions or other CI systems

## Two Test Modes

### 1. Local Mode (PR Testing)
- **Application runs inside the container**
- Playwright's `webServer` starts your dev server
- Tests run against `http://localhost:3000` inside the container
- Used for: PRs, local development, testing code changes before deployment

### 2. Remote Mode (Deployed Testing)  
- **Application is already deployed**
- Tests run against external URL (e.g., `https://your-app.dev`)
- No local server needed
- Used for: Testing deployed environments, smoke tests after deployment

## Setup

### Create Dockerfile

`Dockerfile.playwright`

```dockerfile
# Use official Playwright image (browsers pre-installed)
FROM mcr.microsoft.com/playwright:v1.47.0-noble

WORKDIR /app

# Install pnpm (or npm/yarn)
RUN npm install -g pnpm

# Copy project files
COPY package.json pnpm-lock.yaml ./
COPY . .

# Install dependencies
# If you have a private registry, mount .npmrc as a secret
RUN pnpm install --frozen-lockfile

# For local mode: build your application if needed
# Uncomment if you need to build your app
# RUN pnpm build

# Expose port for dev server (used in local mode)
EXPOSE 3000

# Set environment variables
ENV NODE_OPTIONS="--max_old_space_size=4096"
ENV FORCE_COLOR=1
```

### Add Docker Scripts to package.json

```json
{
  "scripts": {
    "test:e2e:local": "ENVIRONMENT=local playwright test",
    "test:e2e:dev": "ENVIRONMENT=dev playwright test",
    "docker:test:build": "docker build -f Dockerfile.playwright -t playwright-pom .",
    "docker:test:local": "docker run --rm playwright-pom pnpm test:e2e:local",
    "docker:test:dev": "docker run --rm playwright-pom pnpm test:e2e:dev"
  }
}
```

## How It Works

### Local Mode (Testing Local Code)

When `ENVIRONMENT=local`, your `playwright.config.ts` webServer config kicks in:

```typescript
// In playwright.config.ts
const webServer = ENV === 'local'
  ? {
      command: 'npm run dev',           // Starts dev server inside container
      url: 'http://localhost:3000',     // Tests connect to this
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    }
  : undefined
```

**What happens:**
1. Docker container starts
2. Playwright starts your dev server (`npm run dev`)
3. Waits for `localhost:3000` to be ready
4. Runs tests against the local server
5. Shuts down server after tests

### Remote Mode (Testing Deployed App)

When `ENVIRONMENT=dev`, webServer is `undefined`:

```typescript
// Tests use baseURL from config
const getBaseUrl = (env: string) => {
  switch (env) {
    case 'dev':
      return 'https://your-app.dev'  // External URL
    // ...
  }
}
```

**What happens:**
1. Docker container starts
2. No local server starts
3. Tests run directly against `https://your-app.dev`
4. Much faster since no build/start time

## Usage

### Local Development

**Test your code changes:**

```bash
# Build Docker image with your code
npm run docker:test:build

# Run tests in container (starts dev server automatically)
npm run docker:test:local
```

### Test Against Deployed Environment

```bash
# Build Docker image (or use existing)
npm run docker:test:build

# Run tests against .dev environment
npm run docker:test:dev
```

### With Volume Mounts (See Test Results Locally)

```bash
# Mount test results directory to see reports
docker run --rm \
  -v $(pwd)/playwright-report:/app/playwright-report \
  -v $(pwd)/test-results:/app/test-results \
  playwright-pom pnpm test:e2e:local

# View report
npm run report
```

## GitHub Actions Integration

### Pull Request Workflow

Tests code changes before merging:

`.github/workflows/playwright-pr.yml`

```yaml
name: Playwright PR Tests
on:
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4
      
      - name: Build Playwright Docker Image
        run: npm run docker:test:build
      
      - name: Run Tests in Docker
        run: |
          docker run --rm \
            -e CI=true \
            -v $(pwd)/playwright-report:/app/playwright-report \
            -v $(pwd)/test-results:/app/test-results \
            playwright-pom pnpm test:e2e:local
      
      - name: Upload Test Report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

### Deployment Workflow

Tests deployed environment after deployment:

`.github/workflows/playwright-dev.yml`

```yaml
name: Playwright Dev Tests
on:
  workflow_dispatch:  # Manual trigger
  deployment_status:  # Or after deployment

jobs:
  test:
    runs-on: ubuntu-latest
    if: github.event.deployment_status.state == 'success'
    
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4
      
      - name: Build Playwright Docker Image
        run: npm run docker:test:build
      
      - name: Run Tests Against Dev Environment
        run: |
          docker run --rm \
            -e CI=true \
            -e ENVIRONMENT=dev \
            -v $(pwd)/playwright-report:/app/playwright-report \
            playwright-pom pnpm test:e2e:dev
      
      - name: Upload Test Report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report-dev
          path: playwright-report/
```

## Advanced: Testing Specific Projects

For monorepos or multiple test suites:

```bash
# Test specific project
docker run --rm playwright-pom \
  pnpm test:e2e:local --project=chromium

# Run only smoke tests
docker run --rm playwright-pom \
  pnpm playwright test tests/smoke

# Run with grep filter
docker run --rm playwright-pom \
  pnpm test:e2e:local --grep=@critical
```

## Advanced: Private NPM Packages

If you use private npm packages:

```bash
# Build with .npmrc secret
docker build \
  --secret id=npm,src=$HOME/.npmrc \
  -f Dockerfile.playwright \
  -t playwright-pom .
```

Update Dockerfile:

```dockerfile
# Install with secrets mount
RUN --mount=type=secret,id=npm,target=/tmp/.npmrc \
    cp /tmp/.npmrc ~/.npmrc && \
    pnpm install --frozen-lockfile && \
    rm ~/.npmrc
```

## Troubleshooting

### Tests timeout waiting for dev server

**Problem:** Server doesn't start in container

**Solution:**
- Increase `webServer.timeout` in `playwright.config.ts`
- Check server logs: `docker run -it playwright-pom npm run dev`
- Ensure all dependencies are installed in Dockerfile

### Cannot connect to localhost

**Problem:** Tests can't reach dev server

**Solution:**
- Ensure `baseURL` is `http://localhost:3000` for local mode
- Check `webServer.url` matches `baseURL`
- Server might be binding to `127.0.0.1` instead of `0.0.0.0`

### Memory issues during Docker build

**Problem:** Build fails with out of memory

**Solution:**
```dockerfile
# Increase Node memory
ENV NODE_OPTIONS="--max_old_space_size=4096"

# Or during build
RUN NODE_OPTIONS="--max_old_space_size=4096" pnpm install
```

### Tests pass locally but fail in Docker

**Problem:** Environment differences

**Solution:**
- Check environment variables are passed: `-e VAR=value`
- Ensure Docker has enough resources (memory, CPU)
- Verify file paths are absolute or relative to `/app`

## Performance Tips

### 1. Use Multi-stage Builds

```dockerfile
# Build stage
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Test stage
FROM mcr.microsoft.com/playwright:v1.47.0-noble
WORKDIR /app
COPY --from=builder /app .
```

### 2. Cache Dependencies

```dockerfile
# Copy package files first for better caching
COPY package.json pnpm-lock.yaml ./
RUN pnpm install

# Then copy source code
COPY . .
```

### 3. Run Tests in Parallel

```bash
# Multiple workers in CI
docker run --rm -e CI=true playwright-pom \
  pnpm playwright test --workers=2
```

## Summary

| Mode | Use Case | Server Location | Speed | Best For |
|------|----------|----------------|-------|----------|
| **Local** | PR testing | Inside container | Slower | Testing code changes |
| **Remote** | Deployment testing | External (deployed) | Faster | Smoke tests, deployed envs |

**Key Concepts:**
- **Local mode** = App + Tests in Docker, using `webServer` config
- **Remote mode** = Only tests in Docker, pointing to deployed URL
- **Volume mounts** = Share test results between container and host
- **CI integration** = Automate testing on PRs and deployments

For more details on the Playwright configuration, see [README.md](./README.md).

