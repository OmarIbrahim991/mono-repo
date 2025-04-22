import { expect, test } from "vitest"
import { pick, omit, deepClone } from "./object.js"

test("pick - should create object with only specified keys", () => {
	const obj = { a: 1, b: 2, c: 3, d: 4 }
	expect(pick(obj, ["a", "c"])).toEqual({ a: 1, c: 3 })
	expect(pick(obj, [])).toEqual({})
	// @ts-ignore comment
	expect(pick(obj, ["a", "nonexistent"])).toEqual({ a: 1 })
})

test("omit - should create object without specified keys", () => {
	const obj = { a: 1, b: 2, c: 3, d: 4 }
	expect(omit(obj, ["a", "c"])).toEqual({ b: 2, d: 4 })
	expect(omit(obj, [])).toEqual(obj)
	// @ts-ignore comment
	expect(omit(obj, ["nonexistent"])).toEqual(obj)
})

test("deepClone - should create deep copy of object", () => {
	const original = {
		a: 1,
		b: { c: 2, d: [3, 4] },
		e: [{ f: 5 }],
		g: null,
		h: undefined,
	}
	const clone = deepClone(original)

	expect(clone).toEqual(original)
	expect(clone).not.toBe(original)
	expect(clone.b).not.toBe(original.b)
	expect(clone.b.d).not.toBe(original.b.d)
	expect(clone.e[0]).not.toBe(original.e[0])

	// Modify clone should not affect original
	clone.b.c = 10
	clone.e[0].f = 20
	expect(original.b.c).toBe(2)
	expect(original.e[0].f).toBe(5)
})
