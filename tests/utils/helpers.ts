import type { Page } from '@playwright/test'

/**
 * Wait for page to be fully loaded
 * @param page - Playwright page object
 */
export async function waitForPageToLoad(page: Page) {
  await page.waitForFunction(() => document.readyState === 'complete', {
    timeout: 30000,
  })
}

/**
 * Wait for a loading indicator to disappear
 * Useful after form submissions or page transitions
 * @param page - Playwright page object
 * @param selector - Optional custom loader selector
 */
export async function waitForLoaderToDisappear(page: Page, selector?: string) {
  const loaderSelector =
    selector || '[role="progressbar"], .loader, .loading, [data-testid*="loader"]'

  try {
    // Wait for loader to appear first (with short timeout)
    await page.locator(loaderSelector).first().waitFor({ state: 'visible', timeout: 2000 })
  } catch {
    // Loader might not appear, which is fine
  }

  // Wait for loader to disappear
  await page.locator(loaderSelector).first().waitFor({ state: 'hidden', timeout: 30000 })
}

/**
 * Wait for URL to change
 * Useful for verifying navigation
 * @param page - Playwright page object
 * @param expectedPath - Optional path to wait for
 */
export async function waitForUrlChange(page: Page, expectedPath?: string) {
  const currentUrl = page.url()

  if (expectedPath) {
    await page.waitForURL((url) => url.href.includes(expectedPath), { timeout: 30000 })
  } else {
    await page.waitForURL((url) => url.href !== currentUrl, { timeout: 30000 })
  }
}

/**
 * Wait for modal/dialog to be visible and fully loaded
 * @param page - Playwright page object
 */
export async function waitForModalToLoad(page: Page) {
  await waitForPageToLoad(page)

  // Wait for modal to be visible
  await page
    .locator('[role="dialog"], .modal, [data-testid*="modal"]')
    .first()
    .waitFor({
      state: 'visible',
      timeout: 10000,
    })

  // Wait for modal to be fully rendered (opacity/visibility)
  await page.waitForFunction(
    () => {
      const modal = document.querySelector('[role="dialog"], .modal, [data-testid*="modal"]')
      if (!modal) return false
      const style = window.getComputedStyle(modal)
      return style.opacity === '1' || style.visibility === 'visible'
    },
    { timeout: 10000 }
  )
}

/**
 * Wait for network to be idle
 * Useful when waiting for API calls to complete
 * @param page - Playwright page object
 */
export async function waitForNetworkIdle(page: Page) {
  await page.waitForLoadState('networkidle', { timeout: 30000 })
}

/**
 * Scroll element into view
 * @param page - Playwright page object
 * @param selector - Element selector
 */
export async function scrollIntoView(page: Page, selector: string) {
  await page.locator(selector).scrollIntoViewIfNeeded()
}

/**
 * Take a screenshot with a descriptive name
 * @param page - Playwright page object
 * @param name - Screenshot name
 */
export async function takeScreenshot(page: Page, name: string) {
  await page.screenshot({ path: `screenshots/${name}-${Date.now()}.png`, fullPage: true })
}

/**
 * Handle new tab/window opening
 * @param page - Playwright page object
 * @param action - Function that triggers the new tab
 * @returns New page object
 */
export async function handleNewTab(page: Page, action: () => Promise<void>) {
  const [newPage] = await Promise.all([page.context().waitForEvent('page'), action()])

  await newPage.waitForLoadState('domcontentloaded')
  return newPage
}

/**
 * Fill autocomplete/combobox input
 * Useful for address fields, search fields, etc.
 * @param page - Playwright page object
 * @param selector - Input selector
 * @param value - Value to fill
 * @param optionText - Optional text to select from dropdown
 */
export async function fillAutocomplete(
  page: Page,
  selector: string,
  value: string,
  optionText?: string
) {
  const input = page.locator(selector)
  await input.fill(value)

  if (optionText) {
    // Wait for autocomplete dropdown
    await page.waitForTimeout(500)
    await page.getByRole('option', { name: new RegExp(optionText, 'i') }).click()
  }
}

/**
 * Retry an action multiple times
 * @param action - Function to retry
 * @param maxRetries - Maximum number of retries
 * @param delay - Delay between retries in ms
 */
export async function retry<T>(
  action: () => Promise<T>,
  maxRetries = 3,
  delay = 1000
): Promise<T> {
  let lastError: Error | undefined

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await action()
    } catch (error) {
      lastError = error as Error
      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  }

  throw lastError
}

