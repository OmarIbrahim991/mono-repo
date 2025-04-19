import { expect, test } from "vitest"
import { round, formatNumber, clamp } from "./number.js"

test("round - should round numbers to specified decimals", () => {
	expect(round(Math.PI, 2)).toBe(3.14)
	expect(round(Math.PI)).toBe(3)
	expect(round(3.99999, 2)).toBe(4)
	expect(round(-Math.PI, 1)).toBe(-3.1)
})

test("formatNumber - should format numbers according to locale", () => {
	expect(formatNumber(1234567.89)).toBe("1,234,567.89")
	expect(formatNumber(1234.56, { style: "currency", currency: "USD" })).toBe("$1,234.56")
	expect(formatNumber(0.5, { style: "percent" })).toBe("50%")
})

test("clamp - should constrain number within bounds", () => {
	expect(clamp(5, 0, 10)).toBe(5)
	expect(clamp(-5, 0, 10)).toBe(0)
	expect(clamp(15, 0, 10)).toBe(10)
	expect(clamp(7.5, 0, 5)).toBe(5)
})
