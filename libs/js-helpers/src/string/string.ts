/**
 * Collection of string manipulation helper functions.
 */

/**
 * Capitalizes the first letter of a string and converts the rest to lowercase.
 * @param str The string to capitalize
 * @returns The capitalized string
 * @example
 * capitalize("hello") // returns "Hello"
 * capitalize("WORLD") // returns "World"
 */
export const capitalize = (str: string): string => {
	if (!str) return str
	return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Converts a camelCase string to kebab-case.
 * @param str The camelCase string to convert
 * @returns The kebab-case string
 * @example
 * camelToKebab("camelCase") // returns "camel-case"
 * camelToKebab("thisIsATest") // returns "this-is-a-test"
 */
export const camelToKebab = (str: string): string => {
	return str
		.replace(/([A-Z])/g, "-$1") // Add hyphen before any uppercase letter
		.replace(/^-/, "") // Remove hyphen from start if present
		.toLowerCase()
}

/**
 * Converts a kebab-case string to camelCase.
 * @param str The kebab-case string to convert
 * @returns The camelCase string
 * @example
 * kebabToCamel("kebab-case") // returns "kebabCase"
 * kebabToCamel("this-is-a-test") // returns "thisIsATest"
 */
export const kebabToCamel = (str: string): string => {
	return str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()).replace(/-/g, "")
}

/**
 * Truncates a string to a specified length and adds an ending string if truncated.
 * @param str The string to truncate
 * @param length Maximum length of the resulting string (including ending)
 * @param ending String to append if truncated (defaults to "...")
 * @returns The truncated string
 * @example
 * truncate("Hello world", 8) // returns "Hello..."
 * truncate("Hello world", 8, "!") // returns "Hello w!"
 */
export const truncate = (str: string, length: number, ending = "..."): string => {
	if (str.length <= length) return str
	return str.substring(0, length - ending.length) + ending
}
