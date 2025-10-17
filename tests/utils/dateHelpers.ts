/**
 * Date and time helper functions for test data generation
 */

/**
 * Format date as MM/DD/YYYY
 */
export function formatDateUS(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  return `${month}/${day}/${year}`
}

/**
 * Format date as DD/MM/YYYY
 */
export function formatDateEU(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

/**
 * Format date as YYYY-MM-DD
 */
export function formatDateISO(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  return `${year}-${month}-${day}`
}

/**
 * Get date of birth for a person of specific age
 */
export function getDateOfBirthForAge(age: number): string {
  const today = new Date()
  const birthYear = today.getFullYear() - age
  const birthDate = new Date(birthYear, today.getMonth(), today.getDate())
  return formatDateUS(birthDate)
}

/**
 * Get a date X days from now
 */
export function getDaysFromNow(days: number): Date {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date
}

/**
 * Get a date X months from now
 */
export function getMonthsFromNow(months: number): Date {
  const date = new Date()
  date.setMonth(date.getMonth() + months)
  return date
}

/**
 * Get a date X years from now
 */
export function getYearsFromNow(years: number): Date {
  const date = new Date()
  date.setFullYear(date.getFullYear() + years)
  return date
}

/**
 * Check if date is a weekend
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay()
  return day === 0 || day === 6
}

/**
 * Get next business day (skips weekends)
 */
export function getNextBusinessDay(fromDate?: Date): Date {
  const date = fromDate ? new Date(fromDate) : new Date()
  date.setDate(date.getDate() + 1)

  while (isWeekend(date)) {
    date.setDate(date.getDate() + 1)
  }

  return date
}

