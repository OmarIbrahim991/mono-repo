import { expect, test } from "vitest"
import Queue from "./queue"

test("Queue should be empty when created", () => {
	const queue = new Queue<number>()
	expect(queue.isEmpty()).toBe(true)
})

test("Queue should not be empty after enqueue", () => {
	const queue = new Queue<number>()
	queue.enqueue(1)
	expect(queue.isEmpty()).toBe(false)
})

test("Queue enqueue and dequeue should work correctly", () => {
	const queue = new Queue<number>()
	queue.enqueue(1)
	queue.enqueue(2)
	expect(queue.dequeue()).toBe(1)
	expect(queue.dequeue()).toBe(2)
	expect(queue.isEmpty()).toBe(true)
})

test("Queue peek should return front element without removing it", () => {
	const queue = new Queue<number>()
	queue.enqueue(1)
	queue.enqueue(2)
	expect(queue.peek()).toBe(1)
	expect(queue.peek()).toBe(1)
	expect(queue.isEmpty()).toBe(false)
})

test("Queue dequeue and peek should throw error when empty", () => {
	const queue = new Queue<number>()
	expect(() => queue.dequeue()).toThrow()
	expect(() => queue.peek()).toThrow()
})

test("Queue should not be empty if provided with data at initialization", () => {
	const queue = new Queue<number>([1, 2, 3])
	expect(queue.isEmpty()).toBe(false)
	expect(queue.size()).toBe(3)
	expect(queue.peek()).toBe(1)
	expect(queue.dequeue()).toBe(1)
	expect(queue.dequeue()).toBe(2)
	expect(queue.dequeue()).toBe(3)
	expect(queue.isEmpty()).toBe(true)
})

test("Queue size should return correct number of elements", () => {
	const queue = new Queue<number>()
	queue.enqueue(1)
	queue.enqueue(2)
	expect(queue.size()).toBe(2)
	queue.dequeue()
	expect(queue.size()).toBe(1)
	queue.dequeue()
	expect(queue.size()).toBe(0)
})

test("Queue copy should create a deep copy", () => {
	const queue = new Queue<{ value: number }>()
	queue.enqueue({ value: 1 })
	queue.enqueue({ value: 2 })

	const copiedQueue = queue.copy()
	expect(copiedQueue.peek()).toEqual({ value: 1 })
	expect(copiedQueue.size()).toBe(2)

	queue.dequeue()
	queue.dequeue()

	expect(copiedQueue.size()).toBe(2)
	expect(copiedQueue.peek()).toEqual({ value: 1 })
	expect(copiedQueue.dequeue()).toEqual({ value: 1 })
	expect(copiedQueue.dequeue()).toEqual({ value: 2 })
})
