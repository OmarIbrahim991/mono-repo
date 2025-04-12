export default class Queue<T> {
	private items: T[] = []
	private count = 0
	private QueueIsEmptyException = new Error("Queue is empty")

	constructor(arr: T[] = []) {
		this.items = arr
		this.count = arr.length
	}

	enqueue(item: T): void {
		this.items.push(item)
		this.count++
	}

	dequeue(): T | undefined {
		if (this.isEmpty()) {
			throw this.QueueIsEmptyException
		}
		this.count--
		return this.items.shift()
	}

	peek(): T | undefined {
		if (this.isEmpty()) {
			throw this.QueueIsEmptyException
		}
		return this.items[0]
	}

	isEmpty(): boolean {
		return this.count === 0
	}

	size(): number {
		return this.count
	}

	copy(): Queue<T> {
		return new Queue([...this.items])
	}
}
