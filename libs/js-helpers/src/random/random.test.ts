import { expect, test } from "vitest"
import {
	getRandomInt,
	getRandomFloat,
	getRandomBoolean,
	getRandomString,
	getRandomHexColor,
	getRandomRGBColor,
	getRandomRGBAColor,
	getRandomHSLColor,
	getRandomHSLAColor,
	getRandomDate,
} from "./random.js"

test("getRandomInt - should return integer within range", () => {
	const min = 1
	const max = 10
	for (let i = 0; i < 100; i++) {
		const result = getRandomInt(min, max)
		expect(result).toBeGreaterThanOrEqual(min)
		expect(result).toBeLessThanOrEqual(max)
		expect(Number.isInteger(result)).toBe(true)
	}
})

test("getRandomFloat - should return float within range", () => {
	const min = 0
	const max = 1
	for (let i = 0; i < 100; i++) {
		const result = getRandomFloat(min, max)
		expect(result).toBeGreaterThanOrEqual(min)
		expect(result).toBeLessThanOrEqual(max)
	}
})

test("getRandomBoolean - should return boolean", () => {
	const results = new Set()
	for (let i = 0; i < 100; i++) {
		results.add(getRandomBoolean())
	}
	// Should get both true and false after multiple calls
	expect(results.size).toBe(2)
})

test("getRandomString - should return string of specified length", () => {
	const length = 10
	const result = getRandomString(length)
	expect(result).toHaveLength(length)
	expect(typeof result).toBe("string")
	expect(result).toMatch(/^[A-Za-z0-9]+$/)
})

test("getRandomHexColor - should return valid hex color", () => {
	const result = getRandomHexColor()
	expect(result).toMatch(/^#[0-9A-Fa-f]{6}$/)
})

test("getRandomRGBColor - should return valid RGB color", () => {
	const result = getRandomRGBColor()
	expect(result).toMatch(/^rgb\(\d{1,3}, \d{1,3}, \d{1,3}\)$/)
})

test("getRandomRGBAColor - should return valid RGBA color", () => {
	const alpha = 0.5
	const result = getRandomRGBAColor(alpha)
	expect(result).toMatch(/^rgba\(\d{1,3}, \d{1,3}, \d{1,3}, 0\.5\)$/)
})

test("getRandomHSLColor - should return valid HSL color", () => {
	const result = getRandomHSLColor()
	expect(result).toMatch(/^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/)
})

test("getRandomHSLAColor - should return valid HSLA color", () => {
	const alpha = 0.5
	const result = getRandomHSLAColor(alpha)
	expect(result).toMatch(/^hsla\(\d{1,3}, \d{1,3}%, \d{1,3}%, 0\.5\)$/)
})

test("getRandomDate - should return date within range", () => {
	const start = new Date(2023, 0, 1)
	const end = new Date(2023, 11, 31)
	const result = getRandomDate(start, end)

	expect(result).toBeInstanceOf(Date)
	expect(result.getTime()).toBeGreaterThanOrEqual(start.getTime())
	expect(result.getTime()).toBeLessThanOrEqual(end.getTime())
})
