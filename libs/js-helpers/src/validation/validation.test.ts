import { expect, test } from "vitest"
import { isEmail, canParseUrl, isStrongPassword } from "./validation.js"

test("isEmail - should validate email addresses", () => {
	expect(isEmail("test@example.com")).toBe(true)
	expect(isEmail("user.name@domain.co.uk")).toBe(true)
	expect(isEmail("invalid.email")).toBe(false)
	expect(isEmail("@domain.com")).toBe(false)
	expect(isEmail("user@")).toBe(false)
	expect(isEmail("")).toBe(false)
})

test("canParseUrl - should validate URLs", () => {
	expect(canParseUrl("https://example.com")).toBe(true)
	expect(canParseUrl("ftp://files.example.com")).toBe(true)
	expect(canParseUrl("not-a-url")).toBe(false)
	expect(canParseUrl("")).toBe(false)
})

test("isStrongPassword - should validate password strength", () => {
	expect(isStrongPassword("Abcd123!")).toBe(true)
	expect(isStrongPassword("StrongP@ss1")).toBe(true)
	expect(isStrongPassword("abc123")).toBe(false) // Too short
	expect(isStrongPassword("abcdefgh")).toBe(false) // No uppercase
	expect(isStrongPassword("ABCDEFGH")).toBe(false) // No lowercase
	expect(isStrongPassword("Abcdefgh")).toBe(false) // No number
	expect(isStrongPassword("Abcd1234")).toBe(false) // No special char
	expect(isStrongPassword("")).toBe(false)
})
