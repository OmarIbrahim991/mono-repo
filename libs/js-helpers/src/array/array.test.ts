import { expect, test } from "vitest"
import { chunk, unique, groupBy } from "./array.js"

test("chunk - should split array into chunks of specified size", () => {
	const array = [1, 2, 3, 4, 5]
	expect(chunk(array, 2)).toEqual([[1, 2], [3, 4], [5]])
	expect(chunk(array, 3)).toEqual([
		[1, 2, 3],
		[4, 5],
	])
	expect(chunk(array, 1)).toEqual([[1], [2], [3], [4], [5]])
	expect(chunk(array, 5)).toEqual([[1, 2, 3, 4, 5]])
})

test("chunk - should handle empty array", () => {
	expect(chunk([], 2)).toEqual([])
})

test("chunk - should handle size larger than array length", () => {
	expect(chunk([1, 2], 3)).toEqual([[1, 2]])
})

test("unique - should remove duplicate values", () => {
	expect(unique([1, 2, 2, 3, 3, 4])).toEqual([1, 2, 3, 4])
	expect(unique(["a", "b", "b", "c"])).toEqual(["a", "b", "c"])
	expect(unique([true, true, false])).toEqual([true, false])
})

test("unique - should handle empty array", () => {
	expect(unique([])).toEqual([])
})

test("unique - should preserve order of first occurrence", () => {
	expect(unique([3, 1, 2, 3, 2, 1])).toEqual([3, 1, 2])
})

test("groupBy - should group array items by key", () => {
	const users = [
		{ id: 1, role: "admin" },
		{ id: 2, role: "user" },
		{ id: 3, role: "admin" },
		{ id: 4, role: "user" },
	]
	const expected = {
		admin: [
			{ id: 1, role: "admin" },
			{ id: 3, role: "admin" },
		],
		user: [
			{ id: 2, role: "user" },
			{ id: 4, role: "user" },
		],
	}
	expect(groupBy(users, "role")).toEqual(expected)
})

test("groupBy - should handle empty array", () => {
	expect(groupBy([], "key")).toEqual({})
})

test("groupBy - should group by numeric keys", () => {
	const items = [
		{ id: 1, value: 10 },
		{ id: 1, value: 20 },
		{ id: 2, value: 30 },
	]
	const expected = {
		"1": [
			{ id: 1, value: 10 },
			{ id: 1, value: 20 },
		],
		"2": [{ id: 2, value: 30 }],
	}
	expect(groupBy(items, "id")).toEqual(expected)
})
