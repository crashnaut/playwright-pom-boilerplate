import { expect, test } from '@playwright/test'

import { pageFactory } from '../page-objects/pageFactory'

test.describe('Home Page', () => {
  test('should load home page successfully', async ({ page }) => {
    // Navigate to home page using pageFactory
    const homePage = await pageFactory(page).homePage()

    // Verify page title (update with your actual title)
    const title = await homePage.getTitle()
    expect(title).toBeTruthy()

    // Verify URL
    expect(page.url()).toContain('/')
  })

  test('should navigate to login page from home', async ({ page }) => {
    // Navigate to home page
    const homePage = await pageFactory(page).homePage()

    // Click login button
    const loginPage = await homePage.clickLogin()

    // Verify navigation to login page
    expect(loginPage.isOnLoginPage()).toBe(true)
  })

  test('should display hero section', async ({ page }) => {
    // Navigate to home page
    const homePage = await pageFactory(page).homePage()

    // Check if hero section is visible
    const isHeroVisible = await homePage.isHeroVisible()
    expect(isHeroVisible).toBe(true)
  })

  test('should have signup button', async ({ page }) => {
    // Navigate to home page
    const homePage = await pageFactory(page).homePage()

    // Click signup button
    await homePage.clickSignup()

    // Verify navigation (update based on your app's behavior)
    // expect(page.url()).toContain('/signup')
  })
})

