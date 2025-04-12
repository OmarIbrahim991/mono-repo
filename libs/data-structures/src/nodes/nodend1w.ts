import type { Nullable } from "@root/typescript-config/types"
import Node from "./node.js"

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
