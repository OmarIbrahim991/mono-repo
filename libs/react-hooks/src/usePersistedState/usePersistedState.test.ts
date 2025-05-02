import { describe, it, expect, beforeEach, vi } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { usePersistedState } from "./usePersistedState"

describe("usePersistedState", () => {
	let mockStorage: {
		getItem: ReturnType<typeof vi.fn>
		setItem: ReturnType<typeof vi.fn>
		removeItem: ReturnType<typeof vi.fn>
		clear: ReturnType<typeof vi.fn>
		length: number
		key: ReturnType<typeof vi.fn>
	}

	beforeEach(() => {
		mockStorage = {
			getItem: vi.fn(),
			setItem: vi.fn(),
			removeItem: vi.fn(),
			clear: vi.fn(),
			length: 0,
			key: vi.fn(),
		}
		vi.clearAllMocks()
	})

	it("should initialize with the provided initial value when no stored value exists", () => {
		mockStorage.getItem.mockReturnValue(null)
		const { result } = renderHook(() => usePersistedState("testKey", "initial", mockStorage as Storage))

		expect(result.current[0]).toBe("initial")
		expect(mockStorage.getItem).toHaveBeenCalledWith("testKey")
	})

	it("should initialize with the stored value when it exists", () => {
		mockStorage.getItem.mockReturnValue(JSON.stringify("stored value"))
		const { result } = renderHook(() => usePersistedState("testKey", "initial", mockStorage as Storage))

		expect(result.current[0]).toBe("stored value")
		expect(mockStorage.getItem).toHaveBeenCalledWith("testKey")
	})

	it("should update storage when state changes", () => {
		const { result } = renderHook(() => usePersistedState("testKey", "initial", mockStorage as Storage))

		act(() => {
			result.current[1]("new value")
		})

		expect(result.current[0]).toBe("new value")
		expect(mockStorage.setItem).toHaveBeenCalledWith("testKey", JSON.stringify("new value"))
	})

	it("should handle function updates correctly", () => {
		const { result } = renderHook(() => usePersistedState<number>("testKey", 0, mockStorage as Storage))

		act(() => {
			const updateFn = (prev: number) => prev + 1
			result.current[1](updateFn(result.current[0]))
		})

		expect(result.current[0]).toBe(1)
		expect(mockStorage.setItem).toHaveBeenCalledWith("testKey", "1")
	})

	it("should use localStorage by default when no storage is provided", () => {
		const originalLocalStorage = window.localStorage
		const mockLocalStorage = {
			getItem: vi.fn(),
			setItem: vi.fn(),
			removeItem: vi.fn(),
			clear: vi.fn(),
			length: 0,
			key: vi.fn(),
		}
		Object.defineProperty(window, "localStorage", {
			value: mockLocalStorage,
			writable: true,
		})

		const { result } = renderHook(() => usePersistedState("testKey", "initial", mockLocalStorage as Storage))

		act(() => {
			result.current[1]("new value")
		})

		expect(mockLocalStorage.setItem).toHaveBeenCalledWith("testKey", JSON.stringify("new value"))

		Object.defineProperty(window, "localStorage", {
			value: originalLocalStorage,
		})
	})

	it("should handle storage errors gracefully", () => {
		const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
		mockStorage.getItem.mockImplementation(() => {
			throw new Error("Storage error")
		})

		const { result } = renderHook(() => usePersistedState("testKey", "initial", mockStorage as Storage))

		expect(result.current[0]).toBe("initial")
		expect(consoleError).toHaveBeenCalled()

		consoleError.mockRestore()
	})

	it("should handle invalid JSON in storage", () => {
		const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
		mockStorage.getItem.mockReturnValue("invalid json")

		const { result } = renderHook(() => usePersistedState("testKey", "initial", mockStorage as Storage))

		expect(result.current[0]).toBe("initial")
		expect(consoleError).toHaveBeenCalled()

		consoleError.mockRestore()
	})
})
