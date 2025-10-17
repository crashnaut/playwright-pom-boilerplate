/**
 * Playwright configuration for E2E tests
 * Simplified config for single application
 */

import {
  defineConfig,
  devices,
  type PlaywrightTestConfig,
  type ReporterDescription,
} from '@playwright/test'

// Environment configuration
const ENV = process.env.ENVIRONMENT || 'local'

// Base URL based on environment
const getBaseUrl = (env: string) => {
  switch (env) {
    case 'local':
      return 'http://localhost:3000'
    case 'dev':
    case 'development':
      return 'https://your-app.dev' // Update with your .dev URL
    case 'staging':
      return 'https://your-app.staging' // Update with your staging URL
    case 'production':
      return 'https://your-app.com' // Update with your production URL
    default:
      return 'http://localhost:3000'
  }
}

// Base path for routes (useful when app is nested under a path in certain environments)
const getBasePath = (env: string) => {
  // For dev/staging environments where app might be under /app or similar path
  return env === 'dev' || env === 'development' || env === 'production' 
    ? '' // Add path prefix if needed, e.g., '/app'
    : ''
}

// Store basePath in environment for use in page objects
process.env.BASE_PATH = getBasePath(ENV)

// Standard Playwright reporters
const reporters: ReporterDescription[] = [
  ['list'], // Terminal output with test results
  process.env.CI
    ? ['blob', { outputDir: 'blob-report' }]
    : ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ['json', { outputFile: 'playwright-report/results.json' }],
]

// Web server configuration for local development
const webServer =
  ENV === 'local'
    ? {
        command: 'pnpm run dev', // Update with your dev server command
        url: 'http://localhost:3000',
        reuseExistingServer: !process.env.CI,
        stdout: 'ignore' as const,
        stderr: 'ignore' as const,
        timeout: 120000, // 2 minutes
      }
    : undefined

const config: PlaywrightTestConfig = {
  testDir: './tests',
  testMatch: ['**/e2e/**/*.spec.ts', '**/smoke/**/*.spec.ts'],
  outputDir: './test-results',
  reporter: reporters,
  
  // Retry configuration
  retries: process.env.CI ? 2 : 0,
  
  // Timeout configuration
  timeout: 60000, // 60 seconds per test
  expect: {
    timeout: 10000, // 10 seconds for expect assertions
  },
  
  // Run tests in parallel
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined, // Limit workers in CI
  
  // Global setup/teardown
  // globalSetup: ENV === 'local' ? './tests/utils/globalSetup.ts' : undefined,
  
  use: {
    ...devices['Desktop Chrome'],
    baseURL: getBaseUrl(ENV),
    viewport: { width: 1280, height: 720 },
    
    // Collect trace on first retry
    trace: 'on-first-retry',
    
    // Screenshots on failure
    screenshot: 'only-on-failure',
    
    // Video on failure in CI only
    video: process.env.CI ? 'retain-on-failure' : 'off',
    
    // Navigation timeout
    navigationTimeout: 30000,
    
    // Action timeout
    actionTimeout: 10000,
  },

  // Configure projects for different browsers (optional)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment to test on other browsers
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  webServer,
}

export default defineConfig(config)

