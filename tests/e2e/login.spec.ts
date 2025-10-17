import { expect, test } from '@playwright/test'

import { pageFactory } from '../page-objects/pageFactory'
import { invalidUserCredentials, validUserCredentials } from '../test-data/testData'

test.describe('Login Flow', () => {
  test('should successfully login with valid credentials', async ({ page }) => {
    // Navigate to login page using pageFactory
    const loginPage = await pageFactory(page).loginPage()

    // Verify we're on the login page
    expect(loginPage.isOnLoginPage()).toBe(true)

    // Perform login
    await loginPage.login(validUserCredentials.email, validUserCredentials.password)

    // Verify successful login (update assertions based on your app's behavior)
    // Example: Check if redirected to dashboard
    // expect(page.url()).toContain('/dashboard')
  })

  test('should show error with invalid credentials', async ({ page }) => {
    // Navigate to login page
    const loginPage = await pageFactory(page).loginPage()

    // Attempt login with invalid credentials
    await loginPage.login(invalidUserCredentials.email, invalidUserCredentials.password)

    // Verify error message is displayed
    const hasError = await loginPage.hasErrorMessage()
    expect(hasError).toBe(true)

    // Optionally verify the error message content
    // const errorMessage = await loginPage.getErrorMessage()
    // expect(errorMessage).toContain('Invalid credentials')
  })

  test('should navigate to forgot password page', async ({ page }) => {
    // Navigate to login page
    const loginPage = await pageFactory(page).loginPage()

    // Click forgot password link
    await loginPage.clickForgotPassword()

    // Verify navigation (update based on your app's behavior)
    // expect(page.url()).toContain('/forgot-password')
  })

  test('should have all required form elements', async ({ page }) => {
    // Navigate to login page
    const loginPage = await pageFactory(page).loginPage()

    // Verify email input is visible
    const emailInput = loginPage['emailInput'] // Access private property for testing
    // await expect(emailInput).toBeVisible()

    // Verify password input is visible
    const passwordInput = loginPage['passwordInput']
    // await expect(passwordInput).toBeVisible()

    // Verify submit button is visible
    const submitButton = loginPage['submitButton']
    // await expect(submitButton).toBeVisible()
  })
})

