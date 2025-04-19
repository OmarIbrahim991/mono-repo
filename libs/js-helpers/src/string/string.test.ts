import { expect, test } from "vitest"
import { capitalize, camelToKebab, kebabToCamel, truncate } from "./string.js"

test("capitalize - should capitalize first letter and lowercase rest", () => {
	expect(capitalize("hello")).toBe("Hello")
	expect(capitalize("WORLD")).toBe("World")
	expect(capitalize("javaScript")).toBe("Javascript")
	expect(capitalize("")).toBe("")
})

test("camelToKebab - should convert camelCase to kebab-case", () => {
	expect(camelToKebab("camelCase")).toBe("camel-case")
	expect(camelToKebab("thisIsATest")).toBe("this-is-a-test")
	expect(camelToKebab("ABC")).toBe("a-b-c")
	expect(camelToKebab("simpleText")).toBe("simple-text")
})

test("kebabToCamel - should convert kebab-case to camelCase", () => {
	expect(kebabToCamel("kebab-case")).toBe("kebabCase")
	expect(kebabToCamel("this-is-a-test")).toBe("thisIsATest")
	expect(kebabToCamel("simple-text")).toBe("simpleText")
	expect(kebabToCamel("already-camelCase")).toBe("alreadyCamelCase")
})

test("truncate - should truncate string with ellipsis", () => {
	expect(truncate("Hello World", 5)).toBe("He...")
	expect(truncate("Hello", 10)).toBe("Hello")
	expect(truncate("Very long text", 7, "...more")).toBe("...more")
	expect(truncate("Short", 10, "!!!")).toBe("Short")
})
