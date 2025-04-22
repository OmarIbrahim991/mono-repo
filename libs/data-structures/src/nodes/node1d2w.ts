import type { Nullable } from "@root/typescript-config/types"
import Node from "./node.js"

/**
 * A node implementation for doubly linked structures (1-dimensional, 2-way).
 * Contains references to both next and previous nodes in the sequence.
 * @template T The type of data stored in the node
 */
export default class Node1D2W<T> extends Node<T> {
	public next: Nullable<Node1D2W<T>> = null
	public prev: Nullable<Node1D2W<T>> = null

	public getNext(): Nullable<Node1D2W<T>> {
		return this.next
	}

	public getPrev(): Nullable<Node1D2W<T>> {
		return this.prev
	}

	public setNext(node: Nullable<Node1D2W<T>>): Nullable<Node1D2W<T>> {
		const nextNodeToBeReplaced = this.next
		this.next = node
		return nextNodeToBeReplaced
	}

	public setPrev(node: Nullable<Node1D2W<T>>): Nullable<Node1D2W<T>> {
		const prevNodeToBeReplaced = this.prev
		this.prev = node
		return prevNodeToBeReplaced
	}
}
