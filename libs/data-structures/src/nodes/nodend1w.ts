import type { Nullable } from "@root/typescript-config/types"
import Node from "./node.js"

/**
 * A node implementation for tree structures with arbitrary number of children (N-dimensional, 1-way).
 * Contains an array of child nodes.
 * @template T The type of data stored in the node
 */
export default class NodeNd1W<T> extends Node<T> {
	private children: Nullable<NodeNd1W<T>>[] = []

	public getChildren(): Nullable<NodeNd1W<T>>[] {
		return this.children
	}

	public setChildren(nodes: Nullable<NodeNd1W<T>>[]): Nullable<NodeNd1W<T>>[] {
		const childrenToBeReplaced = this.children
		this.children = nodes
		return childrenToBeReplaced
	}
}
