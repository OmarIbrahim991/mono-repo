import Router from "@root/react-hooks/useRouting"
import Nav from "./components/nav/Nav"
import Page from "./components/page/Page"
import "./index.css"

const App = () => {
	return (
		<main className="app">
			<Router>
				<Nav />
				<Page />
			</Router>
		</main>
	)
}

export default App
