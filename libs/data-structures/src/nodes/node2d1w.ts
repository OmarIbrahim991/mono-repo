import type { Nullable } from "@root/typescript-config/types"
import Node from "./node.js"

/**
 * A node implementation for binary tree structures (2-dimensional, 1-way).
 * Contains references to left and right child nodes.
 * @template T The type of data stored in the node
 */
export default class Node2D1W<T> extends Node<T> {
	private left: Nullable<Node2D1W<T>> = null
	private right: Nullable<Node2D1W<T>> = null

	public getLeft(): Nullable<Node2D1W<T>> {
		return this.left
	}

	public getRight(): Nullable<Node2D1W<T>> {
		return this.right
	}

	public setLeft(node: Nullable<Node2D1W<T>>): Nullable<Node2D1W<T>> {
		const leftNodeToBeReplaced = this.left
		this.left = node
		return leftNodeToBeReplaced
	}

	public setRight(node: Nullable<Node2D1W<T>>): Nullable<Node2D1W<T>> {
		const rightNodeToBeReplaced = this.right
		this.right = node
		return rightNodeToBeReplaced
	}
}
