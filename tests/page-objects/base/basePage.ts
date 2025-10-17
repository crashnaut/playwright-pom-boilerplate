import type { Locator, Page } from '@playwright/test'

/**
 * Base Page Object class
 * Contains common functionality shared across all page objects
 */
export class BasePage {
  protected readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  /**
   * Wait for the page to be fully loaded
   */
  async waitForPageToLoad() {
    await this.page.waitForFunction(() => document.readyState === 'complete', {
      timeout: 30000,
    })
  }

  /**
   * Get a button by its accessible name or text
   */
  async getButton(buttonName: string): Promise<Locator> {
    const button = this.page.getByRole('button', { name: new RegExp(buttonName, 'i') })
    await button.waitFor({ state: 'visible' })
    return button
  }

  /**
   * Get a link by its accessible name or text
   */
  getLink(linkName: string): Locator {
    return this.page.getByRole('link', { name: new RegExp(linkName, 'i') })
  }

  /**
   * Get a link that contains the specified text as a partial match
   */
  getLinkContaining(linkText: string): Locator {
    const escapedText = linkText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return this.page.getByRole('link', { name: new RegExp(escapedText, 'i') })
  }

  /**
   * Get an input field by label or placeholder
   */
  getInput(inputName: string): Locator {
    return this.page
      .getByLabel(new RegExp(inputName, 'i'))
      .or(this.page.getByPlaceholder(new RegExp(inputName, 'i')))
  }

  /**
   * Get a checkbox by its label
   */
  getCheckbox(checkboxName: string): Locator {
    return this.page.getByRole('checkbox', { name: new RegExp(checkboxName, 'i') })
  }

  /**
   * Wait for an element to be visible
   */
  async waitForElement(selector: string) {
    await this.page.waitForSelector(selector, { state: 'visible' })
  }

  /**
   * Click and wait for navigation
   */
  async clickAndWaitForNavigation(locator: Locator) {
    const currentUrl = this.page.url()
    await locator.click()
    await this.page.waitForURL((url) => url.href !== currentUrl)
    await this.waitForPageToLoad()
  }

  /**
   * Fill input and wait for any updates
   */
  async fillInput(locator: Locator, value: string) {
    await locator.waitFor({ state: 'visible' })
    await locator.clear()
    await locator.fill(value)
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url()
  }

  /**
   * Check if current URL includes a specific path
   */
  urlIncludes(path: string): boolean {
    return this.page.url().includes(path)
  }
}

