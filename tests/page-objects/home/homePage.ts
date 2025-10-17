import type { Locator } from '@playwright/test'

import { BasePage } from '../base/basePage'

/**
 * Home Page Object
 * Represents the home/landing page of the application
 */
export class HomePage extends BasePage {
  /**
   * Page-specific locators
   */
  private get heroSection(): Locator {
    return this.page.getByTestId('hero-section')
  }

  private get loginButton(): Locator {
    return this.page.getByRole('button', { name: /login|sign in/i })
  }

  private get signupButton(): Locator {
    return this.page.getByRole('button', { name: /sign up|register/i })
  }

  /**
   * Click the login button and navigate to login page
   */
  async clickLogin() {
    await this.loginButton.click()
    await this.waitForPageToLoad()
    
    // Import LoginPage dynamically to avoid circular dependencies
    const { LoginPage } = await import('../login/loginPage')
    return new LoginPage(this.page)
  }

  /**
   * Click the signup button
   */
  async clickSignup() {
    await this.signupButton.click()
    await this.waitForPageToLoad()
  }

  /**
   * Check if hero section is visible
   */
  async isHeroVisible(): Promise<boolean> {
    return await this.heroSection.isVisible()
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title()
  }
}

