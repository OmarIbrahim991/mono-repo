/**
 * A generic Queue (FIFO - First In First Out) data structure implementation.
 * Supports basic queue operations like enqueue, dequeue, and peek.
 * @template T The type of elements stored in the queue
 */
export default class Queue<T> {
	private items: T[] = []
	private count = 0
	private QueueIsEmptyException = new Error("Queue is empty")

	/**
	 * Creates a new Queue, optionally initialized with given elements.
	 * @param arr Optional array of elements to initialize the queue with
	 */
	constructor(arr: T[] = []) {
		this.items = arr
		this.count = arr.length
	}

	/**
	 * Adds an element to the back of the queue.
	 * @param item The element to add
	 */
	enqueue(item: T): void {
		this.items.push(item)
		this.count++
	}

	/**
	 * Removes and returns the front element from the queue.
	 * @throws {Error} If the queue is empty
	 * @returns The front element
	 */
	dequeue(): T | undefined {
		if (this.isEmpty()) {
			throw this.QueueIsEmptyException
		}
		this.count--
		return this.items.shift()
	}

	/**
	 * Returns the front element without removing it.
	 * @throws {Error} If the queue is empty
	 * @returns The front element
	 */
	peek(): T | undefined {
		if (this.isEmpty()) {
			throw this.QueueIsEmptyException
		}
		return this.items[0]
	}

	/**
	 * Checks if the queue is empty.
	 * @returns True if the queue has no elements
	 */
	isEmpty(): boolean {
		return this.count === 0
	}

	/**
	 * Returns the number of elements in the queue.
	 * @returns The queue size
	 */
	size(): number {
		return this.count
	}

	/**
	 * Creates a deep copy of the queue.
	 * @returns A new Queue instance with the same elements
	 */
	copy(): Queue<T> {
		return new Queue([...this.items])
	}

	/**
	 * Returns a copy of the internal array storing the queue elements.
	 * @returns Array containing all elements in the queue (front to back)
	 */
	getItems(): T[] {
		return [...this.items]
	}
}
