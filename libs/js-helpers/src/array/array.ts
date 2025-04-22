/**
 * Collection of array manipulation helper functions.
 */

/**
 * Splits an array into smaller chunks of specified size.
 * The last chunk may be smaller than the specified size if the array length is not divisible by size.
 * @template T The type of elements in the array
 * @param array The array to split into chunks
 * @param size The size of each chunk
 * @returns Array of chunks, where each chunk is an array of elements
 * @example
 * chunk([1, 2, 3, 4, 5], 2) // returns [[1, 2], [3, 4], [5]]
 */
export const chunk = <T>(array: T[], size: number): T[][] => {
	return Array.from({ length: Math.ceil(array.length / size) }, (_, index) =>
		array.slice(index * size, (index + 1) * size),
	)
}

/**
 * Returns a new array with duplicate values removed.
 * Uses Set internally for efficient duplicate removal.
 * @template T The type of elements in the array
 * @param array The array to remove duplicates from
 * @returns New array with unique elements
 * @example
 * unique([1, 2, 2, 3, 3, 4]) // returns [1, 2, 3, 4]
 */
export const unique = <T>(array: T[]): T[] => Array.from(new Set(array))

/**
 * Groups array elements by a specified key.
 * @template T The type of objects in the array
 * @param array The array of objects to group
 * @param key The key to group by, must be a property of T
 * @returns Object with groups as key-value pairs
 * @example
 * groupBy([{id: 1, role: "admin"}, {id: 2, role: "user"}], "role")
 * // returns { admin: [{id: 1, role: "admin"}], user: [{id: 2, role: "user"}] }
 */
export const groupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
	return array.reduce(
		(acc, item) => {
			const groupKey = String(item[key])
			if (!acc[groupKey]) acc[groupKey] = []
			acc[groupKey].push(item)
			return acc
		},
		{} as Record<string, T[]>,
	)
}
