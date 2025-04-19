import { expect, test } from "vitest"
import { formatDate, addDays, isDateBetween } from "./date.js"

test("formatDate - should format date according to pattern", () => {
	const date = new Date(2023, 0, 15) // January 15, 2023
	expect(formatDate(date)).toBe("2023-01-15")
	expect(formatDate(date, "DD/MM/YYYY")).toBe("15/01/2023")
	expect(formatDate(date, "MM-DD-YYYY")).toBe("01-15-2023")
})

test("addDays - should add days to date", () => {
	const date = new Date(2023, 0, 15)
	expect(addDays(date, 5)).toEqual(new Date(2023, 0, 20))
	expect(addDays(date, -5)).toEqual(new Date(2023, 0, 10))
	expect(addDays(date, 20)).toEqual(new Date(2023, 1, 4))
})

test("isDateBetween - should check if date is within range", () => {
	const start = new Date(2023, 0, 1)
	const end = new Date(2023, 0, 31)
	const date = new Date(2023, 0, 15)
	const outsideDate = new Date(2023, 1, 1)

	expect(isDateBetween(date, start, end)).toBe(true)
	expect(isDateBetween(start, start, end)).toBe(true)
	expect(isDateBetween(end, start, end)).toBe(true)
	expect(isDateBetween(outsideDate, start, end)).toBe(false)
})
