import { test, expect } from "vitest"
import LinkedList from "./linked-list.js"

test("LinkedList - create empty list", () => {
	const list = new LinkedList()
	expect(list).toBeDefined()
	expect(list.getSize()).toBe(0)
	expect(list.getHead()).toBeNull()
})

test("LinkedList - append elements", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	expect(list.getSize()).toBe(2)
	expect(list.getHead()?.getData()).toBe(1)
	expect(list.getHead()?.getNext()?.getData()).toBe(2)
})

test("LinkedList - prepend elements", () => {
	const list = new LinkedList()
	list.prepend(1)
	list.prepend(2)
	expect(list.getSize()).toBe(2)
	expect(list.getHead()?.getData()).toBe(2)
	expect(list.getHead()?.getNext()?.getData()).toBe(1)
})

test("LinkedList - delete elements", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.append(3)
	list.delete(2)
	expect(list.getSize()).toBe(2)
	expect(list.getHead()?.getData()).toBe(1)
	expect(list.getHead()?.getNext()?.getData()).toBe(3)
})

test("LinkedList - find element", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.append(3)
	expect(list.getSize()).toBe(3)
	expect(list.find(2)?.getData()).toBe(2)
	expect(list.find(4)).toBeNull()
})

test("LinkedList - toArray conversion", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.append(3)
	expect(list.getSize()).toBe(3)
	expect(list.toArray()).toEqual([1, 2, 3])
})

test("LinkedList - edge cases - delete from empty list", () => {
	const list = new LinkedList()
	expect(() => list.delete(1)).not.toThrow()
	expect(list.getSize()).toBe(0)
})

test("LinkedList - edge cases - delete head", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.delete(1)
	expect(list.getSize()).toBe(1)
	expect(list.getHead()?.getData()).toBe(2)
})

test("LinkedList - edge cases - delete tail", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.delete(2)
	expect(list.getSize()).toBe(1)
	expect(list.getHead()?.getData()).toBe(1)
	expect(list.getHead()?.getNext()).toBeNull()
})

test("LinkedList - edge cases - find in empty list", () => {
	const list = new LinkedList()
	expect(list.find(1)).toBeNull()
})

test("LinkedList - edge cases - append/prepend undefined", () => {
	const list = new LinkedList()
	list.append(undefined)
	list.prepend(undefined)
	expect(list.getSize()).toBe(2)
	expect(list.getHead()?.getData()).toBeUndefined()
})

test("LinkedList - edge cases - empty list to array", () => {
	const list = new LinkedList()
	expect(list.toArray()).toEqual([])
})

test("LinkedList - detect cycle when none exists", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.append(3)
	expect(list.detectCycle()).toBe(false)
})

test("LinkedList - detect cycle when exists", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	list.append(3)
	const lastNode = list.getTail()
	const secondNode = list.getHead()?.getNext()
	if (lastNode && secondNode) {
		lastNode.setNext(secondNode)
	}
	expect(list.detectCycle()).toBe(true)
})

test("LinkedList - toArray throws on cyclic list", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(2)
	const lastNode = list.getTail()
	const firstNode = list.getHead()
	if (lastNode && firstNode) {
		lastNode.setNext(firstNode)
	}
	expect(() => list.toArray()).toThrow()
})

test("LinkedList - insertAt middle", () => {
	const list = new LinkedList()
	list.append(1)
	list.append(3)
	list.insertAt(2, 1)
	expect(list.toArray()).toEqual([1, 2, 3])
})

test("LinkedList - insertAt beginning", () => {
	const list = new LinkedList()
	list.append(2)
	list.insertAt(1, 0)
	expect(list.toArray()).toEqual([1, 2])
})

test("LinkedList - insertAt end", () => {
	const list = new LinkedList()
	list.append(1)
	list.insertAt(2, 5)
	expect(list.toArray()).toEqual([1, 2])
})

test("LinkedList - insertAt invalid index", () => {
	const list = new LinkedList()
	expect(() => list.insertAt(1, -1)).toThrow()
})

test("LinkedList - removeNodeAt middle", () => {
	const list = new LinkedList([1, 2, 3])
	list.removeNodeAt(1)
	expect(list.toArray()).toEqual([1, 3])
})

test("LinkedList - removeNodeAt beginning", () => {
	const list = new LinkedList([1, 2])
	list.removeNodeAt(0)
	expect(list.toArray()).toEqual([2])
})

test("LinkedList - copy empty list", () => {
	const list = new LinkedList()
	const copiedList = list.copy()
	expect(copiedList.toArray()).toEqual([])
})

test("LinkedList - copy populated list", () => {
	const list = new LinkedList([1, 2, 3])
	const copiedList = list.copy()
	expect(copiedList.toArray()).toEqual([1, 2, 3])
	list.clear()
	expect(copiedList.toArray()).toEqual([1, 2, 3])
})

test("LinkedList - getNodeAt valid index", () => {
	const list = new LinkedList([1, 2, 3])
	expect(list.getNodeAt(1)?.getData()).toBe(2)
})

test("LinkedList - getNodeAt invalid index", () => {
	const list = new LinkedList([1])
	expect(() => list.getNodeAt(5)).toThrow()
})

test("LinkedList - clear populated list", () => {
	const list = new LinkedList([1, 2, 3])
	list.clear()
	expect(list.isEmpty()).toBe(true)
	expect(list.getHead()).toBeNull()
	expect(list.getTail()).toBeNull()
})
