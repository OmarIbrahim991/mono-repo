// String helpers
export const capitalize = (str: string): string => {
	if (!str) return str
	return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export const camelToKebab = (str: string): string => {
	return str
		.replace(/([A-Z])/g, "-$1") // Add hyphen before any uppercase letter
		.replace(/^-/, "") // Remove hyphen from start if present
		.toLowerCase()
}

export const kebabToCamel = (str: string): string => {
	return str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()).replace(/-/g, "")
}

export const truncate = (str: string, length: number, ending = "..."): string => {
	if (str.length <= length) return str
	return str.substring(0, length - ending.length) + ending
}
