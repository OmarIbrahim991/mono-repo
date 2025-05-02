import { useState, useCallback } from "react"

/**
 * A React hook that persists state in browser storage (localStorage by default).
 * The state will be automatically saved to storage whenever it changes and
 * restored when the component mounts.
 *
 * @template T The type of the state value
 * @param {string} key The key under which to store the value in storage
 * @param {T} initialValue The initial state value
 * @param {Optional<Storage>} storage Optional storage instance (defaults to localStorage)
 * @returns {[T, (value: T) => void]} A tuple containing the current state and a setter function
 *
 * @example
 * const [count, setCount] = usePersistedState('counter', 0);
 * // Count will persist across page reloads
 * setCount(count + 1);
 *
 * @example
 * // Using with sessionStorage
 * const [user, setUser] = usePersistedState('user', null, window.sessionStorage);
 */
export const usePersistedState = <T>(key: string, initialValue: T, storage?: Storage): [T, (value: T) => void] => {
	if (typeof window === "undefined") {
		console.error("usePersistedState: No window object, returning initial value")
		return [initialValue as T, () => {}]
	}
	const storageInstance = storage || window.localStorage
	const [state, setState] = useState<T>(() => {
		try {
			const item = storageInstance.getItem(key)
			return item ? JSON.parse(item) : initialValue
		} catch (error) {
			console.error(`Error reading key "${key}" from storage`, error)
			return initialValue
		}
	})

	const setPersistedState = useCallback(
		(valueOrFn: T | ((prevState: T) => T)) => {
			try {
				// Use the functional update form of setState
				setState((prevState) => {
					const newValue = valueOrFn instanceof Function ? valueOrFn(prevState) : valueOrFn
					storageInstance.setItem(key, JSON.stringify(newValue))
					return newValue
				})
			} catch (error) {
				console.error(`Error writing key "${key}" to storage`, error)
			}
		},
		[key, storageInstance],
	)

	return [state, setPersistedState]
}
