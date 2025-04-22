/**
 * A generic Stack (LIFO - Last In First Out) data structure implementation.
 * Supports basic stack operations like push, pop, and peek.
 * @template T The type of elements stored in the stack
 */
export default class Stack<T> {
	private items: T[] = []
	private top = -1
	private StacKIsEmptyException = new Error("Stack is empty")

	/**
	 * Creates a new Stack, optionally initialized with given elements.
	 * @param arr Optional array of elements to initialize the stack with
	 */
	constructor(arr: T[] = []) {
		this.items = arr
		this.top = arr.length - 1
	}

	/**
	 * Adds an element to the top of the stack.
	 * @param item The element to add
	 */
	push(item: T): void {
		this.items.push(item)
		this.top++
	}

	/**
	 * Removes and returns the top element from the stack.
	 * @throws {Error} If the stack is empty
	 * @returns The top element
	 */
	pop(): T | undefined {
		if (this.isEmpty()) {
			throw this.StacKIsEmptyException
		}
		this.top--
		return this.items.pop()
	}

	/**
	 * Returns the top element without removing it.
	 * @throws {Error} If the stack is empty
	 * @returns The top element
	 */
	peek(): T | undefined {
		if (this.isEmpty()) {
			throw this.StacKIsEmptyException
		}
		return this.items[this.top]
	}

	/**
	 * Checks if the stack is empty.
	 * @returns True if the stack has no elements
	 */
	isEmpty(): boolean {
		return this.top === -1
	}

	/**
	 * Returns the number of elements in the stack.
	 * @returns The stack size
	 */
	size(): number {
		return this.top + 1
	}

	/**
	 * Creates a deep copy of the stack.
	 * @returns A new Stack instance with the same elements
	 */
	copy(): Stack<T> {
		return new Stack([...this.items])
	}

	/**
	 * Returns a copy of the internal array storing the stack elements.
	 * @returns Array containing all elements in the stack (bottom to top)
	 */
	getItems(): T[] {
		return [...this.items]
	}
}
