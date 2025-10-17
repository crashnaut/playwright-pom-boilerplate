import type { Page } from '@playwright/test'

import { HomePage } from './home/homePage'
import { LoginPage } from './login/loginPage'

/**
 * Combined Page Factory and Navigation helper
 * This factory creates page objects and handles navigation in a single class
 * 
 * Usage:
 *   const homePage = await pageFactory(page).homePage()
 *   const loginPage = await pageFactory(page).loginPage()
 */
class PageFactory {
  private readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  /**
   * Get the base path for routes based on environment
   * Different environments may have different URL structures
   */
  private get basePath(): string {
    const env = process.env.ENVIRONMENT
    // Return environment-specific path prefix if needed
    return env === 'dev' || env === 'development' || env === 'production'
      ? process.env.BASE_PATH || ''
      : ''
  }

  /**
   * Navigate to a specific path and wait for page to load
   * @param path - The relative path to navigate to
   * @param options - Additional navigation options
   */
  private async navigateTo(
    path: string,
    options?: {
      waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' | 'commit'
      waitForComplete?: boolean
    }
  ) {
    const { waitUntil = 'domcontentloaded', waitForComplete = true } = options || {}
    
    await this.page.goto(`${this.basePath}${path}`, {
      waitUntil,
    })

    if (waitForComplete) {
      // Wait until DOM is fully loaded to avoid timing issues
      await this.page.waitForFunction(() => document.readyState === 'complete', {
        timeout: 30000,
      })
    }
  }

  /**
   * Navigate to home page and return HomePage instance
   */
  async homePage(): Promise<HomePage> {
    await this.navigateTo('/')
    return new HomePage(this.page)
  }

  /**
   * Navigate to login page and return LoginPage instance
   */
  async loginPage(): Promise<LoginPage> {
    await this.navigateTo('/login')
    return new LoginPage(this.page)
  }

  /**
   * Get a page object without navigation (useful when already on the page)
   * @param PageClass - The page class to instantiate
   */
  getPage<T>(PageClass: new (page: Page) => T): T {
    return new PageClass(this.page)
  }

  // Add more page factory methods here as you create more page objects
  // Example:
  // async dashboardPage(): Promise<DashboardPage> {
  //   await this.navigateTo('/dashboard')
  //   return new DashboardPage(this.page)
  // }
}

/**
 * Factory function that returns a PageFactory instance
 * 
 * Usage:
 *   const homePage = await pageFactory(page).homePage()
 *   const loginPage = await pageFactory(page).loginPage()
 */
export const pageFactory = (page: Page) => {
  return new PageFactory(page)
}

