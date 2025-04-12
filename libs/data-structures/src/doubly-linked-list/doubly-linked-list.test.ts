import { test, expect } from "vitest"
import DoublyLinkedList from "./doubly-linked-list.js"

test("DoublyLinkedList - create empty list", () => {
	const list = new DoublyLinkedList()
	expect(list.getSize()).toBe(0)
	expect(list.getHead()).toBeNull()
	expect(list.getTail()).toBeNull()
})

test("DoublyLinkedList - create from array", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	expect(list.getSize()).toBe(3)
	expect(list.toString()).toBe("1 <-> 2 <-> 3")
})

test("DoublyLinkedList - append elements", () => {
	const list = new DoublyLinkedList()
	list.append(1)
	list.append(2)
	expect(list.getSize()).toBe(2)
	expect(list.getTail()?.getData()).toBe(2)
	expect(list.getTail()?.getPrev()?.getData()).toBe(1)
})

test("DoublyLinkedList - prepend elements", () => {
	const list = new DoublyLinkedList()
	list.prepend(1)
	list.prepend(2)
	expect(list.getSize()).toBe(2)
	expect(list.getHead()?.getData()).toBe(2)
	expect(list.getHead()?.getNext()?.getData()).toBe(1)
})

test("DoublyLinkedList - delete elements", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	list.delete(2)
	expect(list.getSize()).toBe(2)
	expect(list.toString()).toBe("1 <-> 3")
})

test("DoublyLinkedList - delete head", () => {
	const list = new DoublyLinkedList([1, 2])
	list.delete(1)
	expect(list.getSize()).toBe(1)
	expect(list.getHead()?.getData()).toBe(2)
})

test("DoublyLinkedList - delete from empty list", () => {
	const list = new DoublyLinkedList()
	expect(() => list.delete(1)).not.toThrow()
})

test("DoublyLinkedList - find existing element", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	const node = list.find(2)
	expect(node?.getData()).toBe(2)
})

test("DoublyLinkedList - find non-existing element", () => {
	const list = new DoublyLinkedList([1, 2])
	expect(list.find(3)).toBeNull()
})

test("DoublyLinkedList - get node at valid index", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	expect(list.getNodeAt(1)?.getData()).toBe(2)
})

test("DoublyLinkedList - get node at invalid index", () => {
	const list = new DoublyLinkedList([1])
	expect(() => list.getNodeAt(5)).toThrow()
})

test("DoublyLinkedList - clear list", () => {
	const list = new DoublyLinkedList([1, 2])
	list.clear()
	expect(list.isEmpty()).toBe(true)
	expect(list.getHead()).toBeNull()
	expect(list.getTail()).toBeNull()
})

test("DoublyLinkedList - copy list", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	const copied = list.copy()
	expect(copied.toString()).toBe("1 <-> 2 <-> 3")
	list.clear()
	expect(copied.getSize()).toBe(3)
})

test("DoublyLinkedList - toString empty list", () => {
	const list = new DoublyLinkedList()
	expect(list.toString()).toBe("")
})

test("DoublyLinkedList - toString with elements", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	expect(list.toString()).toBe("1 <-> 2 <-> 3")
})

test("DoublyLinkedList - searchNode with predicate", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	const node = list.searchNode((data) => data > 2)
	expect(node?.getData()).toBe(3)
})

test("DoublyLinkedList - detect cycle when none exists", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	expect(list.detectCycle()).toBe(false)
})

test("DoublyLinkedList - detect cycle when exists", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	const lastNode = list.getTail()
	const secondNode = list.getHead()?.getNext()
	if (lastNode && secondNode) {
		lastNode.setNext(secondNode)
		secondNode.setPrev(lastNode)
	}
	expect(list.detectCycle()).toBe(true)
})

test("DoublyLinkedList - toString throws on cyclic list", () => {
	const list = new DoublyLinkedList([1, 2])
	const lastNode = list.getTail()
	const firstNode = list.getHead()
	if (lastNode && firstNode) {
		lastNode.setNext(firstNode)
		firstNode.setPrev(lastNode)
	}
	expect(() => list.toString()).toThrow()
})

test("DoublyLinkedList - copy throws on cyclic list", () => {
	const list = new DoublyLinkedList([1, 2])
	const lastNode = list.getTail()
	const firstNode = list.getHead()
	if (lastNode && firstNode) {
		lastNode.setNext(firstNode)
		firstNode.setPrev(lastNode)
	}
	expect(() => list.copy()).toThrow()
})

test("DoublyLinkedList - convert to array", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	expect(list.toArray()).toEqual([1, 2, 3])
})

test("DoublyLinkedList - insertAt valid index", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	list.insertAt(1, 4)
	expect(list.toString()).toBe("1 <-> 4 <-> 2 <-> 3")
})

test("DoublyLinkedList - insertAt invalid index", () => {
	const list = new DoublyLinkedList([1, 2])
	expect(() => list.insertAt(5, 3)).toThrow()
})

test("DoublyLinkedList - removeNodeAt valid index", () => {
	const list = new DoublyLinkedList([1, 2, 3])
	list.removeNodeAt(1)
	expect(list.toString()).toBe("1 <-> 3")
})

test("DoublyLinkedList - removeNodeAt invalid index", () => {
	const list = new DoublyLinkedList([1, 2])
	expect(() => list.removeNodeAt(5)).toThrow()
})
