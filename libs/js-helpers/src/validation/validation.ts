/**
 * Collection of data validation helper functions.
 */

/**
 * Validates an email address format.
 * Uses a basic regex pattern to check for common email format requirements.
 * @param email The string to validate as an email address
 * @returns True if the string is a valid email address format
 * @example
 * isEmail("user@domain.com") // returns true
 * isEmail("invalid-email") // returns false
 */
export const isEmail = (email: string): boolean => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	return emailRegex.test(email)
}

/**
 * Checks if a string can be parsed as a valid URL.
 * Uses URL constructor to validate the string.
 * @param str The string to validate as a URL
 * @returns True if the string is a valid URL
 * @example
 * canParseUrl("https://example.com") // returns true
 * canParseUrl("invalid-url") // returns false
 */
export const canParseUrl = (str: string): boolean => {
	try {
		return Boolean(new URL(str))
	} catch (_e) {
		return false
	}
}

/**
 * Validates password strength based on multiple criteria.
 * Requirements:
 * - Minimum length of 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 * @param password The password string to validate
 * @returns True if the password meets all strength requirements
 * @example
 * isStrongPassword("Abcd123!") // returns true
 * isStrongPassword("weak") // returns false
 */
export const isStrongPassword = (password: string): boolean => {
	const minLength = 8
	const hasUpperCase = /[A-Z]/.test(password)
	const hasLowerCase = /[a-z]/.test(password)
	const hasNumbers = /\d/.test(password)
	const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

	return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar
}
