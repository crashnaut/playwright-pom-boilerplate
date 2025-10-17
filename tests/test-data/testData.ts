/**
 * Test data for E2E tests
 * Centralized location for all test data to make maintenance easier
 */

export interface UserCredentials {
  email: string
  password: string
}

export interface UserProfile {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  dateOfBirth: string
}

export interface Address {
  address: string
  unit?: string
  city: string
  state: string
  zipCode: string
}

/**
 * Valid user credentials for testing
 */
export const validUserCredentials: UserCredentials = {
  email: 'test@example.com',
  password: 'SecurePassword123!',
}

/**
 * Invalid user credentials for negative testing
 */
export const invalidUserCredentials: UserCredentials = {
  email: 'invalid@example.com',
  password: 'WrongPassword',
}

/**
 * Default user profile for form testing
 */
export const defaultUserProfile: UserProfile = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phoneNumber: '5551234567',
  dateOfBirth: '01/15/1990',
}

/**
 * Default address for form testing
 */
export const defaultAddress: Address = {
  address: '123 Main Street',
  unit: 'Apt 4B',
  city: 'New York',
  state: 'New York',
  zipCode: '10001',
}

/**
 * Alternative address for testing multiple addresses
 */
export const alternativeAddress: Address = {
  address: '456 Oak Avenue',
  city: 'Los Angeles',
  state: 'California',
  zipCode: '90001',
}

/**
 * Generate a random email for tests that need unique emails
 */
export const generateRandomEmail = (): string => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `test.user.${timestamp}.${random}@example.com`
}

/**
 * Generate a random phone number
 */
export const generateRandomPhoneNumber = (): string => {
  const areaCode = Math.floor(Math.random() * 900) + 100
  const prefix = Math.floor(Math.random() * 900) + 100
  const lineNumber = Math.floor(Math.random() * 9000) + 1000
  return `${areaCode}${prefix}${lineNumber}`
}

/**
 * Test data sets for different scenarios
 */
export const testDataSets = {
  happyPath: {
    user: defaultUserProfile,
    address: defaultAddress,
    credentials: validUserCredentials,
  },
  invalidLogin: {
    credentials: invalidUserCredentials,
  },
  multipleAddresses: {
    primaryAddress: defaultAddress,
    secondaryAddress: alternativeAddress,
  },
}

