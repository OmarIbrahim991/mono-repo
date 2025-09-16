export type Route = {
	id: number
	name: string
}

const routes: Route[] = [
	{
		id: 1,
		name: "Dashboard",
	},
	{
		id: 2,
		name: "Todos",
	},
	{
		id: 3,
		name: "Lists",
	},
	{
		id: 4,
		name: "Currency Exchange",
	},
]

const notFoundRoute: Route = {
	id: 404,
	name: "Not Found",
}

export const getRouteById = (id: number): Route => {
	return routes.find((route) => route.id === id) || notFoundRoute
}

export default routes
