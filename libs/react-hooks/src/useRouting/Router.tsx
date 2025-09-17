import { useState, useMemo } from "react"
import Stack from "@root/data-structures/stack"
import RouterContext from "./routerContext.js"

export type RouterPropsType = {
	children: React.ReactNode
}

const Router = ({ children }: RouterPropsType) => {
	const [routeID, setRouteID] = useState<number>(1)
	const [backHistory, setBackHistory] = useState<Stack<number>>(new Stack<number>())
	const [forwardHistory, setForwardHistory] = useState<Stack<number>>(new Stack<number>())

	const contextValue = useMemo(() => {
		return {
			routeID,
			setRouteID,
			backHistory,
			setBackHistory,
			forwardHistory,
			setForwardHistory,
		}
	}, [routeID, backHistory, forwardHistory])

	return <RouterContext.Provider value={contextValue}>{children}</RouterContext.Provider>
}

export default Router
