export default class Stack<T> {
	private items: T[] = []
	private top = -1
	private StacKIsEmptyException = new Error("Stack is empty")

	constructor(arr: T[] = []) {
		this.items = arr
		this.top = arr.length - 1
	}

	push(item: T): void {
		this.items.push(item)
		this.top++
	}

	pop(): T | undefined {
		if (this.isEmpty()) {
			throw this.StacKIsEmptyException
		}
		this.top--
		return this.items.pop()
	}

	peek(): T | undefined {
		if (this.isEmpty()) {
			throw this.StacKIsEmptyException
		}
		return this.items[this.top]
	}

	isEmpty(): boolean {
		return this.top === -1
	}

	size(): number {
		return this.top + 1
	}

	copy(): Stack<T> {
		return new Stack([...this.items])
	}
}
