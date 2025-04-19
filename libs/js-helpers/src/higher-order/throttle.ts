import type { GenericFunction } from "@root/typescript-config/types"

// Throttle function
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
