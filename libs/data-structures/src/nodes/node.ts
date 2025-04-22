/**
 * Base node class that stores generic data.
 * @template T The type of data stored in the node
 */
export default class Node<T> {
	private data: T

	public constructor(data: T) {
		this.data = data
	}

	public getData(): T {
		return this.data
	}

	public setData(data: T): void {
		this.data = data
	}

	[Symbol.for("nodejs.util.inspect.custom")](): string {
		return `<${JSON.stringify(this.data)}>`
	}
}
