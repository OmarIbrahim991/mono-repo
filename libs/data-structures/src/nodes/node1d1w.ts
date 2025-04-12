import type { Nullable } from "@root/typescript-config/types"
import Node from "./node.js"

export default class Node1D1W<T> extends Node<T> {
	private next: Nullable<Node1D1W<T>> = null

	public getNext(): Node1D1W<T> | null {
		return this.next
	}

	public setNext(node: Nullable<Node1D1W<T>>): Nullable<Node1D1W<T>> {
		const nextNodeToBeReplaced = this.next
		this.next = node
		return nextNodeToBeReplaced
	}
}
