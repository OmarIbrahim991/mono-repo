import type { GenericFunction } from "@root/typescript-config/types"

/**
 * Creates a throttled version of a function that limits how often the function can be called.
 * Ensures the function is called at most once in every specified time period.
 * Useful for handling continuous events like scrolling or dragging.
 *
 * @template T Type of the function to throttle
 * @param func The function to throttle
 * @param limit Time limit in milliseconds between function calls
 * @returns Throttled function that can only be executed once per time limit
 * @example
 * const throttledScroll = throttle(() => {
 *   // Scroll handler that will execute at most once every 100ms
 * }, 100)
 *
 * // Even if scroll events fire rapidly, the handler will only run every 100ms
 * window.addEventListener('scroll', throttledScroll)
 */
export const throttle = <T extends GenericFunction>(func: T, limit: number): ((...args: Parameters<T>) => void) => {
	let inThrottle = false

	return function (this: unknown, ...args: Parameters<T>) {
		if (!inThrottle) {
			func.apply(this, args)
			inThrottle = true
			setTimeout(() => {
				inThrottle = false
			}, limit)
		}
	}
}
