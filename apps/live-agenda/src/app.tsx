import Router from "./components/router/Router"
import Nav from "./components/nav/Nav"
import "./index.css"

const App = () => {
	return (
		<main className="app">
			<Router>
				<Nav />
			</Router>
		</main>
	)
}

export default App
