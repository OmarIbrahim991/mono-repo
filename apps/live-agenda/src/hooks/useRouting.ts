import { use } from "react"
import Stack from "@root/data-structures/stack"
import RouterContext from "../components/router/routerContext"

const useRouting = () => {
	const { routeID, backHistory, forwardHistory, setRouteID, setBackHistory, setForwardHistory } = use(RouterContext)

	const back = () => {
		const backHistoryCopy = backHistory.copy()
		const forwardHistoryCopy = forwardHistory.copy()
		if (!backHistoryCopy.isEmpty()) {
			forwardHistoryCopy.push(routeID)
			const id = backHistoryCopy.pop()
			id && setRouteID(id)
			setBackHistory(backHistoryCopy)
			setForwardHistory(forwardHistoryCopy)
		}
	}

	const forward = () => {
		const backHistoryCopy = backHistory.copy()
		const forwardHistoryCopy = forwardHistory.copy()
		if (!forwardHistoryCopy.isEmpty()) {
			backHistoryCopy.push(routeID)
			const id = forwardHistoryCopy.pop()
			id && setRouteID(id)
			setBackHistory(backHistoryCopy)
			setForwardHistory(forwardHistoryCopy)
		}
	}

	const handleRouteChange = (newRouteID: number) => {
		const backHistoryCopy = backHistory.copy()
		backHistoryCopy.push(routeID)
		setRouteID(newRouteID)
		setBackHistory(backHistoryCopy)
		setForwardHistory(new Stack<number>())
	}

	return {
		routeID,
		backHistory,
		forwardHistory,
		back,
		forward,
		handleRouteChange,
	}
}

export default useRouting
