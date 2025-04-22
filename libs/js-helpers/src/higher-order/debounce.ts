import type { GenericFunction } from "@root/typescript-config/types"

/**
 * Creates a debounced version of a function that delays invoking the function until after
 * a specified wait time has elapsed since the last time it was invoked.
 * Useful for handling frequent events like window resize or search input.
 *
 * @template T Type of the function to debounce
 * @param func The function to debounce
 * @param wait Wait time in milliseconds
 * @returns Debounced function that will only execute after the wait time has elapsed
 * @example
 * const debouncedSearch = debounce((query) => {
 *   // Search operation that will only execute 300ms after the last call
 * }, 300)
 *
 * // These rapid calls will only execute once, 300ms after the last call
 * debouncedSearch("a")
 * debouncedSearch("ap")
 * debouncedSearch("app")
 */
export const debounce = <T extends GenericFunction>(func: T, wait: number): ((...args: Parameters<T>) => void) => {
	let timeout: ReturnType<typeof setTimeout>
	return function (this: unknown, ...args: Parameters<T>) {
		clearTimeout(timeout)
		timeout = setTimeout(() => func.apply(this, args), wait)
	}
}
