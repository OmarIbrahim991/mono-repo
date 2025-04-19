// Number helpers
export const round = (num: number, decimals = 0): number => {
	const factor = 10 ** decimals
	return Math.round(num * factor) / factor
}

export const formatNumber = (num: number, options?: Intl.NumberFormatOptions): string => {
	return new Intl.NumberFormat(undefined, options).format(num)
}

export const clamp = (num: number, min: number, max: number): number => {
	return Math.min(Math.max(num, min), max)
}
