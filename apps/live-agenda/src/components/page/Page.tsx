import { Suspense, lazy, useMemo } from "react"
import { useRouting } from "@root/react-hooks/useRouting"
import NotFound from "../../pages/NotFound"
import routes from "../../routes"

const Page = () => {
	const { currentRoute } = useRouting(routes)
	const PageComponent = useMemo(() => {
		return lazy(async () => {
			try {
				return await import(`../../pages/${currentRoute.name.replaceAll(" ", "")}.tsx`)
			} catch (error) {
				console.error(`Error loading page component for route ID ${currentRoute.id}:`, error)
				return { default: NotFound }
			} finally {
				console.info("Page finished loading")
			}
		})
	}, [currentRoute])

	return (
		<Suspense fallback={<div className="page page-loading">Loading...</div>}>
			<PageComponent />
		</Suspense>
	)
}

export default Page
