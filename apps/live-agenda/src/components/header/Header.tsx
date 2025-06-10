import styles from "./header.module.css"

type HeaderProps = {
	search: string
	setSearch: (search: string) => void
}

const Header = ({ search, setSearch }: HeaderProps) => {
	const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(event.target.value)
	}

	return (
		<header className={styles.header}>
			<div className={styles.nav}>
				<button type="button">&#129032;</button>
				<button type="button">&#129034;</button>
			</div>
			<div className={styles.search_container}>
				<input type="text" value={search} onChange={handleSearch} placeholder="Search..." />
			</div>
		</header>
	)
}

export default Header
