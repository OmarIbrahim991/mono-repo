// Array helpers
export const chunk = <T>(array: T[], size: number): T[][] => {
	return Array.from({ length: Math.ceil(array.length / size) }, (_, index) =>
		array.slice(index * size, (index + 1) * size),
	)
}

export const unique = <T>(array: T[]): T[] => Array.from(new Set(array))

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
