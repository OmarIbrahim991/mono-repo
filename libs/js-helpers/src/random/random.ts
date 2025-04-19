// Random helpers
export const getRandomInt = (min: number, max: number): number => {
	return Math.floor(Math.random() * (max - min + 1)) + min
}

export const getRandomFloat = (min: number, max: number): number => {
	return Math.random() * (max - min) + min
}

export const getRandomBoolean = (): boolean => {
	return Math.random() < 0.5
}

export const getRandomString = (length: number): string => {
	const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
	let result = ""
	for (let i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * characters.length))
	}
	return result
}

export const getRandomHexColor = (): string => {
	return `#${Math.floor(Math.random() * 16777215).toString(16)}`
}

export const getRandomRGBColor = (): string => {
	const r = Math.floor(Math.random() * 256)
	const g = Math.floor(Math.random() * 256)
	const b = Math.floor(Math.random() * 256)
	return `rgb(${r}, ${g}, ${b})`
}

export const getRandomRGBAColor = (alpha: number): string => {
	const r = Math.floor(Math.random() * 256)
	const g = Math.floor(Math.random() * 256)
	const b = Math.floor(Math.random() * 256)
	return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export const getRandomHSLColor = (): string => {
	const h = Math.floor(Math.random() * 360)
	const s = Math.floor(Math.random() * 100)
	const l = Math.floor(Math.random() * 100)
	return `hsl(${h}, ${s}%, ${l}%)`
}

export const getRandomHSLAColor = (alpha: number): string => {
	const h = Math.floor(Math.random() * 360)
	const s = Math.floor(Math.random() * 100)
	const l = Math.floor(Math.random() * 100)
	return `hsla(${h}, ${s}%, ${l}%, ${alpha})`
}

export const getRandomDate = (start: Date, end: Date): Date => {
	return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}
