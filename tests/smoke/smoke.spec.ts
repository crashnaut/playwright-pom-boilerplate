import { expect, test } from '@playwright/test'

import { pageFactory } from '../page-objects/pageFactory'

/**
 * Smoke tests - Quick checks to ensure critical functionality works
 * These should run fast and catch major issues
 */
test.describe('Smoke Tests', () => {
  test('application loads successfully', async ({ page }) => {
    // Navigate to home page
    const homePage = await pageFactory(page).homePage()

    // Verify page is accessible
    expect(page.url()).toBeTruthy()
    
    // Verify page has loaded (status should not be 404/500)
    const response = await page.goto('/')
    expect(response?.status()).toBeLessThan(400)
  })

  test('login page is accessible', async ({ page }) => {
    // Navigate to login page
    const loginPage = await pageFactory(page).loginPage()

    // Verify login page loads
    expect(loginPage.isOnLoginPage()).toBe(true)
  })

  test('critical navigation paths work', async ({ page }) => {
    // Start at home
    const homePage = await pageFactory(page).homePage()
    expect(page.url()).toContain('/')

    // Navigate to login
    const loginPage = await homePage.clickLogin()
    expect(loginPage.isOnLoginPage()).toBe(true)

    // Add more critical navigation paths as needed
  })
})

