import { useEffect, useRef, useState } from "react"

/**
 * A React hook that combines useState with a ref to provide both state management and immediate access to the current state value.
 * This is useful when you need to access the most recent state value in callbacks, event handlers, or effects without stale closures.
 *
 * @template T The type of the state value
 * @param {T} initialState The initial state value
 * @returns {readonly [T, React.Dispatch<React.SetStateAction<T>>, React.RefObject<T>]} A tuple containing:
 * - The current state value
 * - A function to update the state
 * - A ref object that always contains the current state value
 *
 * @example
 * ```tsx
 * const Counter = () => {
 *   const [count, setCount, countRef] = useCurrentState(0);
 *
 *   useEffect(() => {
 *     const timer = setInterval(() => {
 *       // countRef.current will always have the latest value
 *       console.log('Current count:', countRef.current);
 *     }, 1000);
 *     return () => clearInterval(timer);
 *   }, []);
 *
 *   return (
 *     <button onClick={() => setCount(prev => prev + 1)}>
 *       Count: {count}
 *     </button>
 *   );
 * };
 * ```
 */
export const useCurrentState = <T>(
	initialState: T,
): readonly [T, React.Dispatch<React.SetStateAction<T>>, React.RefObject<T>] => {
	const [state, setState] = useState(initialState)
	const ref = useRef(state)

	useEffect(() => {
		ref.current = state
	}, [state])

	return [state, setState, ref] as const
}
