// Object helpers
export const pick = <T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
	return keys.reduce(
		(acc, key) => {
			if (key in obj) acc[key] = obj[key]
			return acc
		},
		{} as Pick<T, K>,
	)
}

export const omit = <T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
	const result = { ...obj }
	for (const key of keys) {
		delete result[key]
	}
	return result
}

export const deepClone = <T>(obj: T): T => {
	if (obj === null || typeof obj !== "object") return obj
	if (Array.isArray(obj)) return obj.map(deepClone) as unknown as T
	return Object.fromEntries(Object.entries(obj as object).map(([key, value]) => [key, deepClone(value)])) as T
}
