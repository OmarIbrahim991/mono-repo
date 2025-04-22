/**
 * Collection of object manipulation helper functions.
 */

/**
 * Creates a new object with only the specified keys from the source object.
 * @template T The type of the source object
 * @template K Keys to pick from the source object
 * @param obj The source object
 * @param keys Array of keys to pick from the object
 * @returns New object containing only the specified keys
 * @example
 * pick({ a: 1, b: 2, c: 3 }, ["a", "c"]) // returns { a: 1, c: 3 }
 */
export const pick = <T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
	return keys.reduce(
		(acc, key) => {
			if (key in obj) acc[key] = obj[key]
			return acc
		},
		{} as Pick<T, K>,
	)
}

/**
 * Creates a new object without the specified keys from the source object.
 * @template T The type of the source object
 * @template K Keys to omit from the source object
 * @param obj The source object
 * @param keys Array of keys to omit from the object
 * @returns New object containing all keys except the specified ones
 * @example
 * omit({ a: 1, b: 2, c: 3 }, ["a", "c"]) // returns { b: 2 }
 */
export const omit = <T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
	const result = { ...obj }
	for (const key of keys) {
		delete result[key]
	}
	return result
}

/**
 * Creates a deep clone of an object or array.
 * Handles nested objects and arrays recursively.
 * @template T The type of the object to clone
 * @param obj The object to clone
 * @returns A deep copy of the object
 * @example
 * deepClone({ a: { b: 2 } }) // returns { a: { b: 2 } } (new reference)
 * deepClone([1, [2, 3]]) // returns [1, [2, 3]] (new reference)
 */
export const deepClone = <T>(obj: T): T => {
	if (obj === null || typeof obj !== "object") return obj
	if (Array.isArray(obj)) return obj.map(deepClone) as T
	return Object.fromEntries(Object.entries(obj as object).map(([key, value]) => [key, deepClone(value)])) as T
}
