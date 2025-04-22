/**
 * Collection of date manipulation helper functions.
 */

/**
 * Formats a date according to a specified format string.
 * Supports YYYY (year), MM (month), and DD (day) tokens.
 * @param date The date to format
 * @param format Format string (defaults to "YYYY-MM-DD")
 * @returns Formatted date string
 * @example
 * formatDate(new Date(2023, 0, 15)) // returns "2023-01-15"
 * formatDate(new Date(2023, 0, 15), "DD/MM/YYYY") // returns "15/01/2023"
 */
export const formatDate = (date: Date, format = "YYYY-MM-DD"): string => {
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, "0")
	const day = String(date.getDate()).padStart(2, "0")

	return format.replace("YYYY", String(year)).replace("MM", month).replace("DD", day)
}

/**
 * Adds or subtracts a specified number of days from a date.
 * @param date The base date
 * @param days Number of days to add (positive) or subtract (negative)
 * @returns New date object with days added/subtracted
 * @example
 * addDays(new Date(2023, 0, 15), 5) // returns Date(2023, 0, 20)
 * addDays(new Date(2023, 0, 15), -5) // returns Date(2023, 0, 10)
 */
export const addDays = (date: Date, days: number): Date => {
	const result = new Date(date)
	result.setDate(result.getDate() + days)
	return result
}

/**
 * Checks if a date falls within a specified date range (inclusive).
 * @param date The date to check
 * @param start Start of the range
 * @param end End of the range
 * @returns True if date is within range
 * @example
 * const date = new Date(2023, 0, 15)
 * const start = new Date(2023, 0, 1)
 * const end = new Date(2023, 0, 31)
 * isDateBetween(date, start, end) // returns true
 */
export const isDateBetween = (date: Date, start: Date, end: Date): boolean => {
	return date >= start && date <= end
}
