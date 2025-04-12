import type { Nullable } from "@root/typescript-config/types"
import Node from "../nodes/node1d2w.js"

export default class DoublyLinkedList<T> {
	private size = 0
	private head: Nullable<Node<T>> = null
	private tail: Nullable<Node<T>> = null
	private CycleDetectedException = new Error("Cycle detected in the linked list")
	private IndexOutOfBoundsException = new Error("Index out of bounds")

	public constructor(arr: T[] = []) {
		for (const item of arr) {
			this.append(item)
		}
	}

	public append(item: T): void {
		const newNode = new Node(item)
		if (this.isEmpty()) {
			this.head = newNode
			this.size++
			return
		}
		if (this.getSize() === 1) {
			this.head?.setNext(newNode)
			newNode.setPrev(this.head)
			this.tail = newNode
			this.size++
			return
		}
		this.tail?.setNext(newNode)
		newNode.setPrev(this.tail)
		this.tail = newNode
		this.size++
	}

	public prepend(item: T): void {
		const newNode = new Node(item)
		if (this.isEmpty()) {
			this.head = newNode
			this.size++
			return
		}
		newNode.setNext(this.head)
		this.head?.setPrev(newNode)
		this.head = newNode
		this.size++
	}

	public delete(item: T): void {
		if (this.isEmpty()) {
			return
		}
		if (this.head?.getData() === item) {
			this.head = this.head.getNext()
			this.size--
			return
		}
		let currentNode = this.head
		while (currentNode !== null && currentNode.getNext() !== null) {
			if (currentNode.getNext()?.getData() === item) {
				currentNode.setNext(currentNode.getNext()?.getNext() || null)
				this.size--
				return
			}
			currentNode = currentNode.getNext()
		}
	}

	public find(item: T): Nullable<Node<T>> {
		if (this.isEmpty()) {
			return null
		}
		const nodeToFind = this.searchNode((nodeData) => nodeData === item)
		if (nodeToFind) {
			return nodeToFind
		}
		return null
	}

	public copy(): DoublyLinkedList<T> {
		if (this.detectCycle()) {
			throw this.CycleDetectedException
		}
		const newList = new DoublyLinkedList<T>()
		let currentNode = this.head
		while (currentNode !== null) {
			newList.append(currentNode.getData())
			currentNode = currentNode.getNext()
		}
		return newList
	}

	public getSize(): number {
		return this.size
	}

	public isEmpty(): boolean {
		return this.getSize() === 0
	}

	public getHead(): Nullable<Node<T>> {
		return this.head
	}

	public getTail(): Nullable<Node<T>> {
		return this.tail
	}

	public clear(): void {
		this.head = null
		this.tail = null
		this.size = 0
	}

	public removeNode(node: Nullable<Node<T>>): void {
		if (node === null) {
			return
		}
		if (node === this.head) {
			this.head = this.head?.getNext() || null
			if (this.head === this.tail) {
				this.tail = this.tail?.getNext() || null
			}
			this.size--
			return
		}
		let currentNode = this.head
		while (currentNode !== null) {
			if (currentNode.getNext() === node) {
				currentNode.setNext(node.getNext())
				this.size--
				return
			}
			currentNode = currentNode.getNext()
		}
	}

	public removeNodeAt(index: number): void {
		if (index < 0 || index >= this.size) {
			throw this.IndexOutOfBoundsException
		}
		if (index === 0) {
			this.head = this.head?.getNext() || null
			if (this.head) {
				this.head.setPrev(null)
			}
			this.size--
			return
		}
		const nodeToDelete = this.getNodeAt(index)
		const prevNode = nodeToDelete?.getPrev() || null
		const nextNode = nodeToDelete?.getNext() || null

		prevNode?.setNext(nextNode)
		nextNode?.setPrev(prevNode)

		if (index === this.size - 1) {
			this.tail = prevNode
		}
		this.size--
	}

	public insertAt(index: number, item: T): void {
		if (index < 0 || index > this.size) {
			throw this.IndexOutOfBoundsException
		}
		if (index === 0) {
			this.prepend(item)
			return
		}
		if (index === this.size) {
			this.append(item)
			return
		}
		const newNode = new Node(item)
		const prevNode = this.getNodeAt(index - 1)
		const nextNode = prevNode?.getNext() || null

		prevNode?.setNext(newNode)
		newNode.setPrev(prevNode)
		newNode.setNext(nextNode)
		nextNode?.setPrev(newNode)
		this.size++
	}

	public getNodeAt(index: number): Nullable<Node<T>> {
		let currentIndex = 0
		let currentNode = this.head
		while (currentNode !== null && currentIndex < index) {
			currentNode = currentNode.getNext()
			currentIndex++
		}
		if (currentNode === null) {
			throw this.IndexOutOfBoundsException
		}
		return currentNode
	}

	public searchNode(searchFunction: (nodeData: T) => boolean): Nullable<Node<T>> {
		let currentNode = this.head
		while (currentNode !== null) {
			if (searchFunction(currentNode.getData())) {
				return currentNode
			}
			currentNode = currentNode.getNext()
		}
		return null
	}

	public detectCycle(): boolean {
		if (this.isEmpty() || this.getSize() === 1) {
			return false
		}
		let slow = this.head
		let fast = this.head

		while (fast !== null && fast.getNext() !== null) {
			slow = slow?.getNext() || null
			fast = fast.getNext()?.getNext() || null

			if (slow === fast) {
				return true
			}
		}
		return false
	}

	public toString(): string {
		if (this.detectCycle()) {
			throw this.CycleDetectedException
		}
		let result = ""
		let currentNode = this.head
		while (currentNode !== null) {
			result += `${currentNode.getData()} <-> `
			currentNode = currentNode.getNext()
		}
		return result.slice(0, -5)
	}

	public toArray(): T[] {
		if (this.detectCycle()) {
			throw this.CycleDetectedException
		}
		const arr: T[] = []
		let currentNode = this.head
		while (currentNode !== null) {
			arr.push(currentNode.getData())
			currentNode = currentNode.getNext()
		}
		return arr
	}
}
