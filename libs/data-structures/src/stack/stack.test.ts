import { expect, test } from "vitest"
import Stack from "./stack"

test("Stack should be empty when created", () => {
	const stack = new Stack<number>()
	expect(stack.isEmpty()).toBe(true)
})

test("Stack should not be empty after push", () => {
	const stack = new Stack<number>()
	stack.push(1)
	expect(stack.isEmpty()).toBe(false)
})

test("Stack push and pop should work correctly", () => {
	const stack = new Stack<number>()
	stack.push(1)
	stack.push(2)
	expect(stack.pop()).toBe(2)
	expect(stack.pop()).toBe(1)
	expect(stack.isEmpty()).toBe(true)
})

test("Stack peek should return top element without removing it", () => {
	const stack = new Stack<number>()
	stack.push(1)
	stack.push(2)
	expect(stack.peek()).toBe(2)
	expect(stack.peek()).toBe(2)
	expect(stack.isEmpty()).toBe(false)
})

test("Stack pop and peek should throw error when empty", () => {
	const stack = new Stack<number>()
	expect(() => stack.pop()).toThrow()
	expect(() => stack.peek()).toThrow()
})

test("Stack should not be empty if provided with data at initialization", () => {
	const stack = new Stack<number>([1, 2, 3])
	expect(stack.isEmpty()).toBe(false)
	expect(stack.size()).toBe(3)
	expect(stack.peek()).toBe(3)
	expect(stack.pop()).toBe(3)
	expect(stack.pop()).toBe(2)
	expect(stack.pop()).toBe(1)
	expect(stack.isEmpty()).toBe(true)
})

test("Stack size should return correct number of elements", () => {
	const stack = new Stack<number>()
	stack.push(1)
	stack.push(2)
	expect(stack.size()).toBe(2)
	stack.pop()
	expect(stack.size()).toBe(1)
	stack.pop()
	expect(stack.size()).toBe(0)
})
