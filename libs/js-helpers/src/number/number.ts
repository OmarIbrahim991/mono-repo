/**
 * Collection of number manipulation helper functions.
 */

/**
 * Rounds a number to a specified number of decimal places.
 * @param num The number to round
 * @param decimals Number of decimal places (defaults to 0)
 * @returns The rounded number
 * @example
 * round(3.14159, 2) // returns 3.14
 * round(3.14159) // returns 3
 */
export const round = (num: number, decimals = 0): number => {
	const factor = 10 ** decimals
	return Math.round(num * factor) / factor
}

/**
 * Formats a number according to the current locale with optional formatting options.
 * @param num The number to format
 * @param options Intl.NumberFormat options for customizing the format
 * @returns Formatted number string
 * @example
 * formatNumber(1234567.89) // returns "1,234,567.89"
 * formatNumber(1234.56, { style: "currency", currency: "USD" }) // returns "$1,234.56"
 */
export const formatNumber = (num: number, options?: Intl.NumberFormatOptions): string => {
	return new Intl.NumberFormat(undefined, options).format(num)
}

/**
 * Constrains a number between a minimum and maximum value.
 * @param num The number to clamp
 * @param min Minimum value
 * @param max Maximum value
 * @returns The clamped number
 * @example
 * clamp(5, 0, 10) // returns 5
 * clamp(-5, 0, 10) // returns 0
 * clamp(15, 0, 10) // returns 10
 */
export const clamp = (num: number, min: number, max: number): number => {
	return Math.min(Math.max(num, min), max)
}
