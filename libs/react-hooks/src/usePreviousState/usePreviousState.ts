import { useRef, useEffect } from "react"
import type { Optional } from "@root/typescript-config/types"

/**
 * A React hook that returns the previous value of a state or prop.
 * This is useful when you need to compare the current value with its previous value.
 *
 * @template T The type of the value to track
 * @param {T} value The current value whose previous state you want to track
 * @returns {T | undefined} The previous value (undefined on first render)
 *
 * @example
 * ```tsx
 * const Counter = () => {
 *   const [count, setCount] = useState(0);
 *   const previousCount = usePreviousState(count);
 *
 *   return (
 *     <div>
 *       Current: {count}, Previous: {previousCount ?? 'None'}
 *     </div>
 *   );
 * };
 * ```
 */
export const usePreviousState = <T>(value: T): Optional<T> => {
	const ref = useRef<Optional<T>>(undefined)
	useEffect(() => {
		ref.current = value
	})
	return ref.current
}
