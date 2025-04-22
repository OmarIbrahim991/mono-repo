import type { Nullable } from "@root/typescript-config/types"
import Node from "../nodes/node1d1w.js"

/**
 * A generic Singly Linked List implementation.
 * Each node points to the next node in the sequence.
 * @template T The type of elements stored in the list
 */
export default class LinkedList<T> {
	private size = 0
	private head: Nullable<Node<T>> = null
	private tail: Nullable<Node<T>> = null
	private CycleDetectedException = new Error("Cycle detected in the linked list")
	private IndexOutOfBoundsException = new Error("Index out of bounds")

	/**
	 * Creates a new LinkedList, optionally initialized with given elements.
	 * @param arr Optional array of elements to initialize the list with
	 */
	public constructor(arr: T[] = []) {
		for (const item of arr) {
			this.append(item)
		}
	}

	/**
	 * Adds an element to the end of the list.
	 * @param item The element to add
	 */
	public append(item: T): void {
		const newNode = new Node(item)
		if (this.isEmpty()) {
			this.head = newNode
			this.size++
			return
		}
		if (this.getSize() === 1) {
			this.head?.setNext(newNode)
			this.tail = newNode
			this.size++
			return
		}
		this.tail?.setNext(newNode)
		this.tail = newNode
		this.size++
	}

	/**
	 * Adds an element to the beginning of the list.
	 * @param item The element to add
	 */
	public prepend(item: T): void {
		const newNode = new Node(item)
		if (this.isEmpty()) {
			this.head = newNode
			this.size++
			return
		}
		newNode.setNext(this.head)
		this.head = newNode
		this.size++
	}

	/**
	 * Removes the first occurrence of an element from the list.
	 * @param item The element to remove
	 */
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

	/**
	 * Finds the first node containing the specified element.
	 * @param item The element to find
	 * @returns The node containing the element, or null if not found
	 */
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

	/**
	 * Creates a deep copy of the list.
	 * @returns A new LinkedList instance with the same elements
	 */
	public copy(): LinkedList<T> {
		const newList = new LinkedList<T>()
		let currentNode = this.head
		while (currentNode !== null) {
			newList.append(currentNode.getData())
			currentNode = currentNode.getNext()
		}
		return newList
	}

	/**
	 * Returns the number of elements in the list.
	 * @returns The list size
	 */
	public getSize(): number {
		return this.size
	}

	/**
	 * Checks if the list is empty.
	 * @returns True if the list has no elements
	 */
	public isEmpty(): boolean {
		return this.getSize() === 0
	}

	/**
	 * Returns the first node in the list.
	 * @returns The head node or null if list is empty
	 */
	public getHead(): Nullable<Node<T>> {
		return this.head
	}

	/**
	 * Returns the last node in the list.
	 * @returns The tail node or null if list is empty
	 */
	public getTail(): Nullable<Node<T>> {
		return this.tail
	}

	/**
	 * Removes all elements from the list.
	 */
	public clear(): void {
		this.head = null
		this.tail = null
		this.size = 0
	}

	/**
	 * Removes a specific node from the list.
	 * @param node The node to remove
	 */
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

	/**
	 * Removes the node at the specified index.
	 * @param index Zero-based index of the node to remove
	 * @throws {Error} If index is out of bounds
	 */
	public removeNodeAt(index: number): void {
		if (index < 0 || index >= this.getSize()) {
			throw this.IndexOutOfBoundsException
		}
		if (index === 0) {
			this.head = this.head?.getNext() || null
			if (this.head === this.tail) {
				this.tail = null
			}
			this.size--
			return
		}
		const prevIndex = index - 1
		const prevNode = this.getNodeAt(prevIndex)
		if (prevNode?.getNext()) {
			const nodeToRemove = prevNode.getNext()
			if (nodeToRemove === this.tail) {
				this.tail = prevNode
			}
			prevNode.setNext(nodeToRemove?.getNext() || null)
			this.size--
		}
	}

	/**
	 * Inserts an element at the specified index.
	 * @param item The element to insert
	 * @param index Zero-based index at which to insert the element
	 * @throws {Error} If index is out of bounds
	 */
	public insertAt(item: T, index: number): void {
		const newNode = new Node(item)
		if (index === 0) {
			this.prepend(item)
			return
		}
		if (index >= this.getSize()) {
			this.append(item)
			return
		}
		if (index < 0) {
			throw this.IndexOutOfBoundsException
		}
		const prevNode = this.getNodeAt(index - 1)
		if (prevNode) {
			newNode.setNext(prevNode.getNext())
			prevNode.setNext(newNode)
			this.size++
		}
	}

	/**
	 * Gets the node at the specified index.
	 * @param index Zero-based index of the node to get
	 * @returns The node at the specified index
	 * @throws {Error} If index is out of bounds
	 */
	public getNodeAt(index: number): Nullable<Node<T>> {
		let currentIndex = 0
		let currentNode = this.head
		while (currentNode !== null && currentIndex < index) {
			currentNode = currentNode.getNext()
			currentIndex++
		}
		if (currentIndex !== index) {
			throw this.IndexOutOfBoundsException
		}
		return currentNode
	}

	/**
	 * Searches for a node that satisfies the given predicate.
	 * @param searchFunction Predicate function that returns true for the desired element
	 * @returns The first node that satisfies the predicate, or null if none found
	 */
	public searchNode(searchFunction: (item: T) => boolean): Nullable<Node<T>> {
		let currentNode = this.head
		while (currentNode !== null) {
			if (searchFunction(currentNode.getData())) {
				return currentNode
			}
			currentNode = currentNode.getNext()
		}
		return null
	}

	/**
	 * Checks if the list contains a cycle.
	 * @returns True if the list contains a cycle
	 */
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

	/**
	 * Returns a string representation of the list.
	 * @returns String representation of the list elements
	 * @throws {Error} If the list contains a cycle
	 */
	public toString(): string {
		if (this.detectCycle()) {
			throw this.CycleDetectedException
		}
		let str = ""
		let currentNode = this.head
		while (currentNode !== null) {
			str += currentNode.getData()
			if (currentNode.getNext() !== null) {
				str += " -> "
			}
			currentNode = currentNode.getNext()
		}
		return str
	}

	/**
	 * Converts the list to an array.
	 * @returns Array containing all elements in the list
	 * @throws {Error} If the list contains a cycle
	 */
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
