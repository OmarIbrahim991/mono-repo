import { useContext, useCallback, useMemo } from "react"
import Stack from "@root/data-structures/stack"
import RouterContext from "../components/router/routerContext"
import { getRouteById } from "../routes"

const useRouting = () => {
	const { routeID, backHistory, forwardHistory, setRouteID, setBackHistory, setForwardHistory } = useContext(RouterContext)
	const currentRoute = useMemo(() => getRouteById(routeID), [routeID])

	const back = useCallback(() => {
		const backHistoryCopy = backHistory.copy()
		const forwardHistoryCopy = forwardHistory.copy()
		if (!backHistoryCopy.isEmpty()) {
			forwardHistoryCopy.push(routeID)
			const id = backHistoryCopy.pop()
			id && setRouteID(id)
			setBackHistory(backHistoryCopy)
			setForwardHistory(forwardHistoryCopy)
		}
	}, [setRouteID, setBackHistory, setForwardHistory, routeID, backHistory, forwardHistory])

	const forward = useCallback(() => {
		const backHistoryCopy = backHistory.copy()
		const forwardHistoryCopy = forwardHistory.copy()
		if (!forwardHistoryCopy.isEmpty()) {
			backHistoryCopy.push(routeID)
			const id = forwardHistoryCopy.pop()
			id && setRouteID(id)
			setBackHistory(backHistoryCopy)
			setForwardHistory(forwardHistoryCopy)
		}
	}, [setRouteID, setBackHistory, setForwardHistory, routeID, backHistory, forwardHistory])

	const handleRouteChange = useCallback(
		(newRouteID: number) => {
			if (!newRouteID || newRouteID === routeID) {
				return
			}
			const backHistoryCopy = backHistory.copy()
			backHistoryCopy.push(routeID)
			setRouteID(newRouteID)
			setBackHistory(backHistoryCopy)
			setForwardHistory(new Stack<number>())
		},
		[setRouteID, setBackHistory, setForwardHistory, routeID, backHistory],
	)

	return {
		routeID,
		currentRoute,
		backHistory,
		forwardHistory,
		back,
		forward,
		handleRouteChange,
	}
}

export default useRouting
