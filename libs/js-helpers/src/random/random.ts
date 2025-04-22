/**
 * Collection of random value generation helper functions.
 */

/**
 * Generates a random integer between min and max (inclusive).
 * @param min Minimum value (inclusive)
 * @param max Maximum value (inclusive)
 * @returns Random integer between min and max
 * @example
 * getRandomInt(1, 10) // returns a number between 1 and 10
 */
export const getRandomInt = (min: number, max: number): number => {
	return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Generates a random float between min and max.
 * @param min Minimum value (inclusive)
 * @param max Maximum value (exclusive)
 * @returns Random float between min and max
 * @example
 * getRandomFloat(0, 1) // returns a number between 0 and 1
 */
export const getRandomFloat = (min: number, max: number): number => {
	return Math.random() * (max - min) + min
}

/**
 * Generates a random boolean value.
 * @returns Random true or false value
 */
export const getRandomBoolean = (): boolean => {
	return Math.random() < 0.5
}

/**
 * Generates a random string of specified length using alphanumeric characters.
 * @param length Length of the string to generate
 * @returns Random string of specified length
 * @example
 * getRandomString(8) // might return "Ab3kP9mN"
 */
export const getRandomString = (length: number): string => {
	const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
	let result = ""
	for (let i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * characters.length))
	}
	return result
}

/**
 * Generates a random hexadecimal color code.
 * @returns Random color in hexadecimal format
 * @example
 * getRandomHexColor() // might return "#FF5733"
 */
export const getRandomHexColor = (): string => {
	return `#${Math.floor(Math.random() * 16777215)
		.toString(16)
		.padStart(6, "0")}`
}

/**
 * Generates a random RGB color.
 * @returns Random color in RGB format
 * @example
 * getRandomRGBColor() // might return "rgb(255, 87, 51)"
 */
export const getRandomRGBColor = (): string => {
	const r = Math.min(255, Math.floor(Math.random() * 256))
	const g = Math.min(255, Math.floor(Math.random() * 256))
	const b = Math.min(255, Math.floor(Math.random() * 256))
	return `rgb(${r}, ${g}, ${b})`
}

/**
 * Generates a random RGBA color with specified alpha value.
 * @param alpha Alpha value between 0 and 1
 * @returns Random color in RGBA format
 * @example
 * getRandomRGBAColor(0.5) // might return "rgba(255, 87, 51, 0.5)"
 */
export const getRandomRGBAColor = (alpha: number): string => {
	const r = Math.min(255, Math.floor(Math.random() * 256))
	const g = Math.min(255, Math.floor(Math.random() * 256))
	const b = Math.min(255, Math.floor(Math.random() * 256))
	const clampedAlpha = Math.max(0, Math.min(1, alpha))
	return `rgba(${r}, ${g}, ${b}, ${clampedAlpha})`
}

/**
 * Generates a random HSL color.
 * @returns Random color in HSL format
 * @example
 * getRandomHSLColor() // might return "hsl(180, 50%, 50%)"
 */
export const getRandomHSLColor = (): string => {
	const h = Math.floor(Math.random() * 360)
	const s = Math.min(100, Math.floor(Math.random() * 101))
	const l = Math.min(100, Math.floor(Math.random() * 101))
	return `hsl(${h}, ${s}%, ${l}%)`
}

/**
 * Generates a random HSLA color with specified alpha value.
 * @param alpha Alpha value between 0 and 1
 * @returns Random color in HSLA format
 * @example
 * getRandomHSLAColor(0.5) // might return "hsla(180, 50%, 50%, 0.5)"
 */
export const getRandomHSLAColor = (alpha: number): string => {
	const h = Math.floor(Math.random() * 360)
	const s = Math.min(100, Math.floor(Math.random() * 101))
	const l = Math.min(100, Math.floor(Math.random() * 101))
	const clampedAlpha = Math.max(0, Math.min(1, alpha))
	return `hsla(${h}, ${s}%, ${l}%, ${clampedAlpha})`
}

/**
 * Generates a random date between two dates.
 * @param start Start date
 * @param end End date
 * @returns Random date between start and end dates
 * @example
 * const start = new Date(2023, 0, 1)
 * const end = new Date(2023, 11, 31)
 * getRandomDate(start, end) // returns a random date in 2023
 */
export const getRandomDate = (start: Date, end: Date): Date => {
	return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}
