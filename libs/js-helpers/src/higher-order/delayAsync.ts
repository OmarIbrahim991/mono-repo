/**
 * Executes a function after a specified delay.
 *
 * @template T The type of the value returned by the function
 * @param {() => T | Promise<T>} func - The function to execute after the delay
 * @param {number} delay - The delay time in milliseconds (must be non-negative)
 * @returns {Promise<T>} A promise that resolves with the result of the function
 * @throws {Error} If the delay parameter is negative
 *
 * @example
 * // Example usage:
 * const result = await delayAsync(() => "Hello", 1000);
 * // Will print "Hello" after 1 second
 * console.log(result);
 */
export const delayAsync = async <T>(func: () => T | Promise<T>, delay: number): Promise<T> => {
	if (delay < 0) {
		throw new Error("Delay must be non-negative")
	}

	return new Promise((resolve, reject) => {
		setTimeout(async () => {
			try {
				const result = await func()
				resolve(result)
			} catch (error) {
				reject(error)
			}
		}, delay)
	})
}
