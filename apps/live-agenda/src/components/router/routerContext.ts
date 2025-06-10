import { createContext } from "react"
import type Stack from "@root/data-structures/stack"

export type RouterContextType = {
	routeID: number
	setRouteID: (id: number) => void
	backHistory: Stack<number>
	setBackHistory: (stack: Stack<number>) => void
	forwardHistory: Stack<number>
	setForwardHistory: (stack: Stack<number>) => void
}

const RouterContext = createContext<RouterContextType>({} as RouterContextType)

export default RouterContext
