import { useRouting } from "@root/react-hooks/useRouting"
import routes from "../../routes"
import styles from "./nav.module.css"

const Nav = () => {
	const { back, forward, handleRouteChange, currentRoute, backHistory, forwardHistory } = useRouting(routes)

	return (
		<aside className={styles.nav_container}>
			<nav className={styles.nav}>
				<h4 className={styles.title}>{currentRoute.name}</h4>
				<button type="button" title="Back" onClick={back} disabled={backHistory?.isEmpty()}>
					&#129032;
				</button>
				<button type="button" title="Forward" onClick={forward} disabled={forwardHistory?.isEmpty()}>
					&#129034;
				</button>
			</nav>
			<ul className={styles.list_items}>
				{routes.map((item) => (
					<li key={item.id} className={styles.list_item}>
						<button type="button" className={currentRoute.id === item.id ? styles.selected_item : styles.item} onClick={() => handleRouteChange(item.id)}>
							{item.name}
						</button>
					</li>
				))}
			</ul>
		</aside>
	)
}

export default Nav
