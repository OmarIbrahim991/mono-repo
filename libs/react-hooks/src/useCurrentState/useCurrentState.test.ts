import { describe, expect, it } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { useCurrentState } from "./useCurrentState"

describe("useCurrentState", () => {
	it("should initialize with the given value", () => {
		const { result } = renderHook(() => useCurrentState("initial"))
		const [state, _, ref] = result.current

		expect(state).toBe("initial")
		expect(ref.current).toBe("initial")
	})

	it("should update both state and ref when setState is called", () => {
		const { result } = renderHook(() => useCurrentState("initial"))

		act(() => {
			const [_, setState] = result.current
			setState("updated")
		})

		const [state, __, ref] = result.current
		expect(state).toBe("updated")
		expect(ref.current).toBe("updated")
	})

	it("should work with different value types", () => {
		type TestObject = { count: number }
		const initialValue: TestObject = { count: 0 }

		const { result } = renderHook(() => useCurrentState<TestObject>(initialValue))

		act(() => {
			const [_, setState] = result.current
			setState({ count: 42 })
		})

		const [state, __, ref] = result.current
		expect(state).toEqual({ count: 42 })
		expect(ref.current).toEqual({ count: 42 })
	})

	it("should handle functional updates", () => {
		const { result } = renderHook(() => useCurrentState(0))

		act(() => {
			const [_, setState] = result.current
			setState((prev) => prev + 1)
		})

		const [state, __, ref] = result.current
		expect(state).toBe(1)
		expect(ref.current).toBe(1)
	})

	it("should maintain reference equality of setState between renders", () => {
		const { result, rerender } = renderHook(() => useCurrentState(0))
		const [_, initialSetState] = result.current

		rerender()

		const [__, nextSetState] = result.current
		expect(nextSetState).toBe(initialSetState)
	})

	it("should handle null values", () => {
		const { result } = renderHook(() => useCurrentState<string | null>("initial"))

		act(() => {
			const [_, setState] = result.current
			setState(null)
		})

		const [state, __, ref] = result.current
		expect(state).toBeNull()
		expect(ref.current).toBeNull()
	})
})
