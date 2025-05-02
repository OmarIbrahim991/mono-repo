import { renderHook, act } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { usePreviousState } from "./usePreviousState"

describe("usePreviousState", () => {
	it("should return undefined on initial render", () => {
		const { result } = renderHook(() => usePreviousState("initial"))
		expect(result.current).toBeUndefined()
	})

	it("should return previous value after value changes", () => {
		const { result, rerender } = renderHook(({ value }) => usePreviousState(value), {
			initialProps: { value: "initial" },
		})

		expect(result.current).toBeUndefined()

		act(() => {
			rerender({ value: "updated" })
		})
		expect(result.current).toBe("initial")

		act(() => {
			rerender({ value: "final" })
		})
		expect(result.current).toBe("updated")
	})

	it("should work with numbers", () => {
		const { result, rerender } = renderHook(({ value }) => usePreviousState(value), {
			initialProps: { value: 42 },
		})

		expect(result.current).toBeUndefined()

		act(() => {
			rerender({ value: 100 })
		})
		expect(result.current).toBe(42)

		act(() => {
			rerender({ value: 200 })
		})
		expect(result.current).toBe(100)
	})

	it("should work with objects", () => {
		type TestObject = { test: string }
		const { result, rerender } = renderHook(({ value }: { value: TestObject }) => usePreviousState(value), {
			initialProps: { value: { test: "initial" } },
		})

		expect(result.current).toBeUndefined()

		act(() => {
			rerender({ value: { test: "updated" } })
		})
		expect(result.current).toEqual({ test: "initial" })
	})

	it("should handle null values", () => {
		const { result, rerender } = renderHook(({ value }) => usePreviousState(value), {
			initialProps: { value: null as null },
		})

		expect(result.current).toBeUndefined()

		act(() => {
			rerender({ value: null })
		})
		expect(result.current).toBe(null)
	})
})
